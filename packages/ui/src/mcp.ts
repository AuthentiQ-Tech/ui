/**
 * Minimal MCP stdio server. Reads the installed catalog, so answers match the version the product installed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { searchCatalog, showComponent, type Catalog } from "./catalog";

interface RpcRequest {
  jsonrpc?: string;
  id?: number | string;
  method?: string;
  params?: { name?: string; arguments?: Record<string, unknown> };
}

interface RpcResponse {
  jsonrpc: "2.0";
  id: number | string;
  result?: unknown;
  error?: { code: number; message: string };
}

const version = (JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../package.json"), "utf8")) as { version: string }).version;

const tools = [
  { name: "list_components", description: "List components with import lines and when to use them.", inputSchema: { type: "object", properties: {} } },
  { name: "get_component", description: "Return one component doc, including generated props.", inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
  { name: "search", description: "Search components, foundations, tokens, and icons.", inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
  { name: "get_tokens", description: "Return token names and Tailwind utilities.", inputSchema: { type: "object", properties: {} } },
  { name: "get_icon", description: "Return one icon by name or tag.", inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
];

function argument(args: Record<string, unknown>, key: string): string {
  const value = args[key];
  return typeof value === "string" ? value : "";
}

export function callTool(name: string | undefined, args: Record<string, unknown>, catalog: Catalog): string {
  if (name === "list_components") {
    return JSON.stringify(catalog.components.map((component) => ({ name: component.name, import: component.import, when: component.when, doc: component.doc })));
  }
  if (name === "get_component") return showComponent(catalog, argument(args, "name"));
  if (name === "search") return JSON.stringify(searchCatalog(catalog, argument(args, "query")));
  if (name === "get_tokens") return JSON.stringify(catalog.tokens);
  if (name === "get_icon") {
    const query = argument(args, "name").toLowerCase();
    const icon = catalog.icons.find((entry) => entry.name.toLowerCase() === query)
      ?? catalog.icons.find((entry) => entry.tags.some((tag) => tag.toLowerCase() === query));
    if (!icon) return JSON.stringify({ found: false, message: "No matching icon is installed. The icon pack ships from @authentiq-tech/icons." });
    return JSON.stringify({ found: true, ...icon });
  }
  throw new Error(`Unknown tool ${name ?? ""}`);
}

export function handleMcpMessage(message: RpcRequest, catalog: Catalog): RpcResponse | undefined {
  if (message.id === undefined || message.method === undefined) return undefined;
  if (message.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id: message.id,
      result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "authentiq-ui", version } },
    };
  }
  if (message.method === "tools/list") return { jsonrpc: "2.0", id: message.id, result: { tools } };
  if (message.method === "tools/call") {
    try {
      const text = callTool(message.params?.name, message.params?.arguments ?? {}, catalog);
      return { jsonrpc: "2.0", id: message.id, result: { content: [{ type: "text", text }] } };
    } catch (error) {
      const text = error instanceof Error ? error.message : "Tool failed";
      return { jsonrpc: "2.0", id: message.id, result: { content: [{ type: "text", text }], isError: true } };
    }
  }
  return { jsonrpc: "2.0", id: message.id, error: { code: -32601, message: `Unknown method ${message.method}` } };
}

export function serveMcp(catalog: Catalog, input: NodeJS.ReadableStream, output: NodeJS.WritableStream): void {
  let buffer = Buffer.alloc(0);
  input.on("data", (chunk: Buffer) => {
    buffer = Buffer.concat([buffer, chunk]);
    for (;;) {
      const headerEnd = buffer.indexOf("\r\n\r\n");
      if (headerEnd === -1) return;
      const header = buffer.subarray(0, headerEnd).toString("utf8");
      const length = Number(/Content-Length: (\d+)/i.exec(header)?.[1] ?? "0");
      const start = headerEnd + 4;
      if (buffer.length < start + length) return;
      const body = buffer.subarray(start, start + length).toString("utf8");
      buffer = buffer.subarray(start + length);
      const response = handleMcpMessage(JSON.parse(body) as RpcRequest, catalog);
      if (!response) continue;
      const payload = Buffer.from(JSON.stringify(response));
      output.write(`Content-Length: ${payload.length}\r\n\r\n`);
      output.write(payload);
    }
  });
}
