# @sketchicon/dom

Create inline SVG icons with vanilla JavaScript.

```sh
npm install @sketchicon/dom @sketchicon/lucide
```

## With a bundler

```js
import { createSketchIcon, updateSketchIcon } from "@sketchicon/dom";
import Search from "@sketchicon/lucide/icons/search";

const icon = createSketchIcon(Search, { title: "Search" });
document.body.append(icon);

updateSketchIcon(icon, Search, { size: 32, roughness: 1, title: "Search" });
```

Updates keep the SVG element and its listeners. Pass the complete next options. Omitted drawing options reset to defaults and previously managed attributes are removed.

Use `title` for meaningful icons. Unlabeled icons are decorative. Set native SVG attributes with `attributes: { class: "icon", "aria-label": "Search" }`. Explicit attributes override defaults.

## Plain HTML

Copy these files into your site's `vendor/` folder.

| Installed file | Local file |
| --- | --- |
| `node_modules/@sketchicon/dom/dist/browser.js` | `vendor/sketchicon.js` |
| `node_modules/@sketchicon/lucide/dist/icons/search.js` | `vendor/search.js` |

Serve the page and both modules together.

```html
<button id="search-button">Search</button>
<script type="module">
  import { createSketchIcon } from "./vendor/sketchicon.js";
  import Search from "./vendor/search.js";
  document.querySelector("#search-button").prepend(createSketchIcon(Search));
</script>
```

For an iframe, pass `iframe.contentDocument` as the third argument to `createSketchIcon`. For server-side paths without a DOM, use `renderSketch` from `@sketchicon/core`.

[Drawing options](https://github.com/MayankBansal12/sketchicon#drawing-options) · [Browse icons](https://sketchicon.com/#icons)
