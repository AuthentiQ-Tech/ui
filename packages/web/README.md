# @authentiq-tech/web

React 19 components for AuthentiQ products. [Browse live examples](https://authentiq-tech.github.io/ui/) or [try the audio console](https://authentiq-tech.github.io/ui/showcase/).

Install with `pnpm add @authentiq-tech/web @authentiq-tech/icons` in a Tailwind CSS 4.1+ project. Import these styles once.

```css
@import "tailwindcss";
@import "@authentiq-tech/web/styles.css";
@import "@authentiq-tech/icons/icons.css" layer(base);
```

```tsx
import { Button, themeAttributes } from "@authentiq-tech/web";

export function Save({ onSave }: { onSave: () => void }) {
  return (
    <div {...themeAttributes({ theme: "default", mode: "light" })}>
      <Button onClick={onSave}>Save</Button>
    </div>
  );
}
```

Import audio tools from `@authentiq-tech/web/audio`. Find examples with `authentiq-ui show Fader` or open `dist/docs/components/fader.md`. The installed creation guide is in `docs/creation.md`.

[Source and product setup](https://github.com/AuthentiQ-Tech/ui#installation). Internal tooling distributed under MIT. No external support or contributions.
