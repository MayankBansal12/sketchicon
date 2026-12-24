# How SketchIcon renders icons

Lucide and Hugeicons Core Free supply the shapes. The icon packs store geometry, so the same icon works with every renderer. The core turns each shape into SVG paths. Web components render inline SVG and the native component uses `react-native-svg`.

## Custom geometry

Pass an object with a `primitives` array and an optional `viewBox` to any renderer. The default view box is `0 0 24 24`.

```tsx
import { SketchIcon } from "sketchicon";

const divider = {
  primitives: [{ type: "line", x1: 3, y1: 12, x2: 21, y2: 12 }],
} as const;

<SketchIcon icon={divider} roughness={1} />;
```

Supported primitives are paths, lines, polylines, polygons, circles, ellipses and rectangles. See the [geometry types](packages/core/src/types.ts) for their fields.

## Paths without a UI framework

```ts
import { renderSketch } from "@sketchicon/core";
import Search from "@sketchicon/lucide/icons/search";

const paths = renderSketch(Search, { roughness: 1.5, seed: 0 });
```

Each result has SVG path data (`d`) and optional `opacity`. Identical geometry, options and package versions produce the same paths on the server and client. Set `roughness` to `0` for the original lines.

## Catalog generation

`npm run generate` builds both packs and the website catalog. Icons with fills or unsupported styling are excluded. Each generated pack includes a `compatibility-report.json` with the exclusions.
