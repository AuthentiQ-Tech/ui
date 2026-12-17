/**
 * Props tables come from the TypeScript compiler. Do not parse component
 * source with regular expressions for this.
 */
import { dirname, join } from "node:path";
import ts from "typescript";

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string;
  description: string;
}

const programs = new Map<string, ts.Program>();

function programFor(file: string): ts.Program {
  const cached = programs.get(file);
  if (cached) return cached;
  const webRoot = join(dirname(file), "..", "..");
  const configPath = join(webRoot, "tsconfig.json");
  const read = ts.readConfigFile(configPath, ts.sys.readFile);
  if (read.error) throw new Error(ts.flattenDiagnosticMessageText(read.error.messageText, "\n"));
  const parsed = ts.parseJsonConfigFileContent(read.config, ts.sys, webRoot);
  const program = ts.createProgram([file], parsed.options);
  programs.set(file, program);
  return program;
}

function declaredHere(symbol: ts.Symbol, source: ts.SourceFile): boolean {
  return (symbol.getDeclarations() ?? []).some((declaration) => declaration.getSourceFile().fileName === source.fileName);
}

function isOptional(symbol: ts.Symbol): boolean {
  if ((symbol.flags & ts.SymbolFlags.Optional) !== 0) return true;
  return (symbol.getDeclarations() ?? []).some((declaration) => ts.isPropertySignature(declaration) && declaration.questionToken !== undefined);
}

function cleanDefault(text: string): string {
  const trimmed = text.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function defaultsIn(source: ts.SourceFile): Map<string, string> {
  const defaults = new Map<string, string>();
  const visit = (node: ts.Node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === "defaultVariants" && ts.isObjectLiteralExpression(node.initializer)) {
      for (const property of node.initializer.properties) {
        if (!ts.isPropertyAssignment(property)) continue;
        const name = property.name.getText(source).replace(/["']/g, "");
        defaults.set(name, cleanDefault(property.initializer.getText(source)));
      }
    }
    if (ts.isBindingElement(node) && node.initializer && ts.isIdentifier(node.name)) {
      defaults.set(node.name.text, cleanDefault(node.initializer.getText(source)));
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return defaults;
}

function jsDocDefault(symbol: ts.Symbol, checker: ts.TypeChecker): string | undefined {
  const tags = symbol.getJsDocTags(checker);
  const tag = tags.find((entry) => entry.name === "default");
  const text = tag?.text?.map((part) => part.text).join("").trim();
  return text || undefined;
}

function descriptionOf(symbol: ts.Symbol, checker: ts.TypeChecker): string {
  return ts.displayPartsToString(symbol.getDocumentationComment(checker)).replace(/\s+/g, " ").replace(/@default\s+\S+/, "").trim();
}

function simplifyType(text: string, optional: boolean): string {
  text = text.replace(/import\("react"\)\./g, "");
  const wrapped = /^NonNullable<([\s\S]+)>$/.exec(text);
  if (wrapped?.[1]) text = wrapped[1];
  if (optional) text = text.replace(/ \| undefined/g, "").replace(/ \| null/g, "");
  return text;
}

function typeOf(checker: ts.TypeChecker, symbols: ts.Symbol[], source: ts.SourceFile, optional: boolean): string {
  const texts = symbols.map((symbol) => {
    const location = symbol.valueDeclaration ?? source;
    const text = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(symbol, location),
      location,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    );
    return simplifyType(text, optional);
  });
  return [...new Set(texts)].join(" | ");
}

export function extractProps(file: string, exportName: string): PropDoc[] {
  const program = programFor(file);
  const source = program.getSourceFile(file);
  if (!source) throw new Error(`${file}: TypeScript did not load the component`);
  const diagnostics = ts.getPreEmitDiagnostics(program, source).filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
  if (diagnostics.length > 0) {
    const message = diagnostics.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")).join("\n");
    throw new Error(`${file}:\n${message}`);
  }

  const checker = program.getTypeChecker();
  const declaration = source.statements.find(
    (statement): statement is ts.FunctionDeclaration =>
      ts.isFunctionDeclaration(statement) && statement.name?.text === exportName && statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) === true,
  );
  const signature = declaration ? checker.getSignatureFromDeclaration(declaration) : undefined;
  const parameter = signature?.getParameters()[0];
  if (!declaration || !parameter) throw new Error(`${file}: exported function ${exportName} was not found`);
  const propsType = checker.getTypeOfSymbolAtLocation(parameter, declaration);
  const parts = propsType.isUnion() ? propsType.types : [propsType];
  const symbols = new Map<string, ts.Symbol[]>();
  for (const part of parts) {
    for (const symbol of checker.getPropertiesOfType(part)) {
      if (!declaredHere(symbol, source)) continue;
      const group = symbols.get(symbol.getName()) ?? [];
      group.push(symbol);
      symbols.set(symbol.getName(), group);
    }
  }

  const defaults = defaultsIn(source);
  return [...symbols.values()]
    .sort((a, b) => (a[0]?.valueDeclaration?.getStart(source) ?? 0) - (b[0]?.valueDeclaration?.getStart(source) ?? 0))
    .map((group) => {
      const first = group[0];
      if (!first) return undefined;
      const optional = group.some(isOptional);
      const description = group.map((symbol) => descriptionOf(symbol, checker)).find((text) => text.length > 0) ?? "";
      const documentedDefault = group.map((symbol) => jsDocDefault(symbol, checker)).find((text) => text !== undefined);
      return {
        name: first.getName(),
        type: typeOf(checker, group, source, optional),
        required: !optional,
        defaultValue: defaults.get(first.getName()) ?? documentedDefault ?? "",
        description,
      };
    })
    .filter((prop): prop is PropDoc => prop !== undefined);
}

export function renderPropsTable(props: PropDoc[]): string {
  const rows = props.map((prop) => {
    const type = prop.type.replaceAll("|", "\\|");
    const description = prop.description.replaceAll("|", "\\|");
    return `| ${prop.name} | ${type} | ${prop.required ? "yes" : "no"} | ${prop.defaultValue} | ${description} |`;
  });
  return ["| Name | Type | Required | Default | Description |", "| --- | --- | --- | --- | --- |", ...rows].join("\n");
}

export function applyProps(markdown: string, table: string): string {
  const match = /## Props\n[\s\S]*?(?=\n## )/.exec(markdown);
  if (!match) throw new Error("component doc is missing a Props section");
  return markdown.replace(match[0], `## Props\n\n${table}\n`);
}
