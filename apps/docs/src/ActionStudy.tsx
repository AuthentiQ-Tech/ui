import { CodeSample } from "./StudySamples";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { ChevronRightIcon, DownloadIcon, FavoriteFilledIcon, FavoriteIcon } from "@authentiq-tech/icons";
import { ScrollView, Button, IconButton, Switch, type ButtonProps, type IconButtonProps } from "@authentiq-tech/web";
import { useState } from "react";

const variants = ["filled", "tonal", "elevated", "outlined", "text"] as const;
const iconVariants = ["standard", "filled", "tonal", "outlined"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const heights = [32, 40, 56, 96, 136];
const states = ["Enabled", "Hover", "Focus", "Pressed", "Disabled", "Unselected", "Selected", "Selected disabled"] as const;

type Variant = typeof variants[number] | typeof iconVariants[number];
type SampleProps = {
  icon: boolean;
  variant: Variant;
  size: NonNullable<ButtonProps["size"]>;
  shape: NonNullable<ButtonProps["shape"]>;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

function Sample({icon, variant, selected, ...props}: SampleProps) {
  const toggle = selected === undefined ? {} : {selected};
  if (icon) {
    const style: IconButtonProps["variant"] = variant === "text" || variant === "elevated" ? "standard" : variant;
    return <IconButton {...props} {...toggle} variant={style} aria-label="Favorite"
      icon={<FavoriteIcon animate={false}/>} selectedIcon={<FavoriteFilledIcon animate={false}/>}/>;
  }
  return <Button {...props} {...toggle} variant={variant === "standard" ? "filled" : variant}
    leadingIcon={selected ? <FavoriteFilledIcon animate={false}/> : <FavoriteIcon animate={false}/>}>Favorite</Button>;
}

export function ActionStudy({ icon, ...props }: StudyProps & { icon: boolean }) {
  const { theme, setTheme } = props;
  const [variant, setVariant] = useState<Variant>(icon ? "tonal" : "filled");
  const [size, setSize] = useState<typeof sizes[number]>("md");
  const [square, setSquare] = useState(false);
  const [selected, setSelected] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const options = icon ? iconVariants : variants;
  const shape = square ? "square" : "round";
  const sample = {icon, shape, size, variant} satisfies SampleProps;
  const name = icon ? "IconButton" : "Button";
  const source = [
    `import { ${name} } from "@authentiq-tech/web";`,
    toggle ? 'import { FavoriteIcon, FavoriteFilledIcon } from "@authentiq-tech/icons";' : 'import { FavoriteIcon } from "@authentiq-tech/icons";',
    ...(toggle ? ['import { useState } from "react";'] : []),
    "",
    toggle ? "export function Favorite() {" : "export function Favorite({ onFavorite }: { onFavorite: () => void }) {",
    ...(toggle ? [`  const [selected, setSelected] = useState(${selected});`] : []),
    "  return (",
    `    <${name}`,
    `      variant="${variant}" size="${size}" shape="${shape}"`,
    ...(disabled ? ["      disabled"] : []),
    ...(toggle ? ["      selected={selected}", "      onClick={() => setSelected(!selected)}"] : ["      onClick={onFavorite}"]),
    ...(icon ? ['      aria-label="Favorite"', '      icon={<FavoriteIcon />}',
      ...(toggle ? ["      selectedIcon={<FavoriteFilledIcon />}"] : []), "    />"] :
      [toggle ? "      leadingIcon={selected ? <FavoriteFilledIcon /> : <FavoriteIcon />}" : "      leadingIcon={<FavoriteIcon />}", "    >Favorite</Button>"]),
    "  );",
    "}",
  ].join("\n");
  const slug = icon ? "icon-button" : "button";
  return (
    <StudyLayout {...props} slug={slug}>
      <header className="pt-3">
        <p className="text-label-large text-primary">Actions / Material 3 Expressive</p>
        <h1 className="mt-2 text-display-medium sm:text-display-large">{name}</h1>
        <p className="mt-2 text-body-large text-on-surface-variant">
          {icon ? "Use a familiar symbol for a compact action. Always give it an accessible name." :
            "Use a short label that tells people what will happen. Reserve the strongest fill for the main action."}
        </p>
      </header>
      <section aria-label="Playground" className="grid items-stretch gap-7 lg:grid-cols-2">
        <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-4 sm:p-8">
          <div className="aq-paper w-full min-w-0 rounded-extra-large" data-raised="">
            <ScrollView axis="horizontal" aria-label="Action preview" contentClassName="grid min-h-40 place-items-center px-3 py-12">
              <Sample {...sample} disabled={disabled} {...(toggle ? {selected} : {})}
                onClick={() => { if (toggle) setSelected(!selected); }}/>
            </ScrollView>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5">
          <fieldset>
            <legend className="mb-3 text-title-medium">Variant</legend>
            <div className="flex flex-wrap gap-2">
              {options.map(value => <Button key={value} variant="tonal" selected={value === variant}
                onClick={() => setVariant(value)}>{value[0]?.toUpperCase()}{value.slice(1)}</Button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-title-medium">Size</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map(value => <Button key={value} variant="tonal" selected={value === size}
                onClick={() => setSize(value)}>{value.toUpperCase()}</Button>)}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Switch checked={square} onChange={e => setSquare(e.target.checked)}>Square</Switch>
            <Switch checked={toggle} onChange={e => setToggle(e.target.checked)}>Toggle</Switch>
            <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disabled</Switch>
          </div>
          <p className="text-body-medium text-on-surface-variant" aria-live="polite">
            {disabled ? "Disabled. Switch it back on to test the press." : toggle ?
              (selected ? "Selected. Activate again to reverse the shape." : "Unselected. Activate Favorite to change the shape and fill.") :
              "Hold Favorite to tighten the corners. Release to see the spring settle. Turn on Toggle to test selection."}
          </p>
        </div>
      </section>
      <section aria-label="Variants">
        <h2 className="text-headline-small">Variants</h2>
        <p className="mt-2 text-body-medium text-on-surface-variant">Choose a sample to apply its style throughout the study.</p>
        <div className="mt-4 flex flex-wrap items-center gap-6 rounded-extra-large bg-surface-container-low p-6">
          {options.map(value => <figure key={value} className="grid justify-items-center gap-3">
            <Sample {...sample} size="sm" variant={value} onClick={() => setVariant(value)}/>
            <figcaption className="text-label-medium capitalize">{value}</figcaption>
          </figure>)}
        </div>
      </section>
      <section aria-label="Sizes">
        <h2 className="text-headline-small">Sizes</h2>
        <ScrollView aria-label="Action sizes" axis="horizontal" className="mt-4 rounded-extra-large bg-surface-container-low" contentClassName="flex w-full flex-wrap items-end justify-around gap-6 p-4 sm:p-6">
          {sizes.map((value, index) => <figure key={value} className="grid shrink-0 justify-items-center gap-4">
            <Sample {...sample} size={value} onClick={() => setSize(value)}/>
            <figcaption className="text-label-medium">{value.toUpperCase()} · {heights[index]} px</figcaption>
          </figure>)}
        </ScrollView>
      </section>
      <section aria-label="States">
        <h2 className="text-headline-small">Interaction states</h2>
        <p className="mt-2 text-body-medium text-on-surface-variant">Still frames for the current variant and shape at small size. Use Tab, Space or Enter in the playground to test real focus and activation.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {states.map(state => <figure key={state} className="grid justify-items-center gap-4 rounded-large bg-surface-container-low px-1 py-6">
            <div inert data-frame={state}>
              <Sample {...sample} size="sm" disabled={state.toLowerCase().includes("disabled")}
                {...(state.startsWith("Selected") ? {selected: true} : state === "Unselected" ? {selected: false} : {})}/>
            </div>
            <figcaption className="text-label-medium">{state}</figcaption>
          </figure>)}
        </div>
      </section>
      <section>
        <h2 className="text-headline-small">Motion and shapes</h2>
        <p className="mt-2 text-body-medium text-on-surface-variant">Press either toggle to compare round and square. Color settles before the corner spring. A pointer press also sends a ripple from the contact point.</p>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          {(["round", "square"] as const).map(form => <figure key={form} className="grid justify-items-center gap-3">
            <Sample {...sample} size="md" shape={form} selected={selected} onClick={() => setSelected(!selected)}/>
            <figcaption className="text-label-medium capitalize">{form}</figcaption>
          </figure>)}
          <Button variant="text" onClick={() => setSelected(!selected)}>Replay selection</Button>
          <Switch checked={theme.motion === "standard"} onChange={e => setTheme({...theme, motion: e.target.checked ? "standard" : "expressive"})}>Standard motion</Switch>
        </div>
        <p className="mt-5 text-body-medium text-on-surface-variant">Reduced motion skips the ripple and transitions. Neither button supports dragging.</p>
      </section>
      {!icon && <section>
        <h2 className="text-headline-small">Label and icon placement</h2>
        <div className="mt-5 flex flex-wrap gap-4">
          <Button variant="tonal">Label only</Button>
          <Button leadingIcon={<DownloadIcon/>}>Download</Button>
          <Button variant="outlined" trailingIcon={<ChevronRightIcon/>}>Continue</Button>
          <Button variant="text" asChild><a href={import.meta.env.BASE_URL + "foundations/paper/"}>Link to Soft paper</a></Button>
        </div>
      </section>}
      <section>
        <h2 className="text-headline-small">Usage</h2>
        <CodeSample className="mt-4">{source}</CodeSample>
      </section>
    </StudyLayout>
  );
}
