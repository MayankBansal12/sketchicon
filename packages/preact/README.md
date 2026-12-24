# @sketchicon/preact

Hand-drawn SVG icons for Preact 10.29.8 through 10.x. Works with Preact's JSX runtime, server rendering and hydration.

```sh
npm install @sketchicon/preact @sketchicon/lucide
```

```tsx
import { SketchIcon } from "@sketchicon/preact";
import Search from "@sketchicon/lucide/icons/search";

export function SearchIcon() {
  return <SketchIcon icon={Search} size={20} title="Search" />;
}
```

Use your bundler's Preact preset or set `"jsx": "react-jsx"` and `"jsxImportSource": "preact"` in TypeScript.

- Use `svgRef` to access the SVG element. Normal Preact `ref` behavior is unchanged.
- Pass SVG attributes and native events directly. Native hyphenated attributes take precedence over camelCase aliases.
- Give meaningful icons a `title`, `aria-label` or `aria-labelledby`. Unlabeled icons are decorative.

[Drawing options](https://github.com/MayankBansal12/sketchicon#drawing-options) · [Browse icons](https://sketchicon.com/#icons)
