# SketchIcon

Hand-drawn SVG icons for React, Next.js, Vue, Nuxt, Preact, vanilla JavaScript, React Native and Expo.

[Browse 7,042 icons](https://sketchicon.com/#icons) from Lucide and Hugeicons Core Free. Pick an icon, adjust the stroke and copy the code for your framework.

## Installation

Run this in your app folder and choose one or both icon packs.

```sh
npx sketchicon@latest
```

The installer detects your framework from `package.json`. For plain JavaScript, run `npx sketchicon@latest --framework vanilla`. If several frameworks are present, pass `--framework` with a value from the table.

| App | `--framework` | Import from |
| --- | --- | --- |
| [React](packages/runtime/README.md) | `react` | `sketchicon` |
| [Next.js](packages/runtime/README.md#nextjs) | `next` | `sketchicon/server` for Server Components, `sketchicon` for client components |
| [Vue 3 / Nuxt](packages/vue/README.md) | `vue` | `@sketchicon/vue` |
| [Preact](packages/preact/README.md) | `preact` | `@sketchicon/preact` |
| [Vanilla JavaScript](packages/dom/README.md) | `vanilla` | `@sketchicon/dom` |
| [React Native](packages/runtime/README.md#react-native-and-expo) | `react-native` | `sketchicon/native` |
| [Expo](packages/runtime/README.md#react-native-and-expo) | `expo` | `sketchicon/native` |

The installer adds `react-native-svg` for native apps and uses `expo install` for Expo. In a bare React Native app, install iOS pods and rebuild after adding the dependency.

[CLI options and CI setup](packages/create-sketchicon/README.md) · [Upgrading from 0.1](packages/runtime/MIGRATION.md)

## Use an icon

For example, install Lucide in a React app with `npm install sketchicon @sketchicon/lucide`.

```tsx
import Search from "@sketchicon/lucide/icons/search";
import { SketchIcon } from "sketchicon";

export function SearchButton() {
  return (
    <button type="button">
      <SketchIcon icon={Search} size={20} />
      Search
    </button>
  );
}
```

To use Hugeicons, install `@sketchicon/hugeicons` and pass an icon such as `Home` to the same renderer.

```ts
import Home from "@sketchicon/hugeicons/icons/home-01";
```

The icon is decorative when the button already has a label. For a standalone icon, give it a `title` or use `accessibilityLabel` on native.

## Drawing options

| Option | Default | Effect |
| --- | --- | --- |
| `size` | `24` | Width and height |
| `strokeWidth` | `1.5` | Line thickness |
| `roughness` | `1.5` | From clean lines at `0` to the loosest strokes at `2` |
| `seed` | `0` | Changes the stroke pattern while keeping it repeatable |

[Custom geometry](PRODUCT.md) · [Development and tests](TESTING.md) · [Agent guide](https://sketchicon.com/llms.txt) · [MIT license](LICENSE)
