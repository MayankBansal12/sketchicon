# SketchIcon Usage

## Install

Run the installer in your app folder and choose one or both icon packs.

```sh
npx sketchicon@latest
```

## Install by framework

The initializer detects React, Vue, Preact, Next.js, React Native and Expo from
direct dependencies. Vanilla JavaScript has nothing to detect, so it needs
`--framework vanilla` (or an interactive choice). Pass `--framework` to override
detection, and use `--all` to install both icon packs.

| Framework | Initialize | Manual install |
| --- | --- | --- |
| React | `npx sketchicon@latest --framework react --lucide` | `npm install sketchicon @sketchicon/lucide` |
| Next.js | `npx sketchicon@latest --framework next --lucide` | `npm install sketchicon @sketchicon/lucide` |
| Vue 3.3+ (including Nuxt) | `npx sketchicon@latest --framework vue --lucide` | `npm install @sketchicon/vue @sketchicon/lucide` |
| Preact | `npx sketchicon@latest --framework preact --lucide` | `npm install @sketchicon/preact @sketchicon/lucide` |
| Vanilla JavaScript | `npx sketchicon@latest --framework vanilla --lucide` | `npm install @sketchicon/dom @sketchicon/lucide` |
| React Native 0.79+ | `npx sketchicon@latest --framework react-native --lucide` | `npm install sketchicon @sketchicon/lucide react-native-svg@^15.0.0` |
| Expo SDK 53+ | `npx sketchicon@latest --framework expo --lucide` | `npm install sketchicon @sketchicon/lucide`, then `npx expo install react-native-svg` |

For React Native and Expo the installer also adds `react-native-svg`. For bare React Native, install pods on iOS and rebuild the app.

## React, Next.js and Preact

```tsx
import { Search } from "@sketchicon/lucide";
import { SketchIcon } from "sketchicon";

<SketchIcon icon={Search} size={20} aria-label="Search" />;
```

For Next.js Server Components, import from `sketchicon/server`. For Preact, import from `@sketchicon/preact` and use Preact's JSX runtime.

Both packs work with every renderer. For Hugeicons, install `@sketchicon/hugeicons` and pass `Home01Icon` as the icon.

```ts
import { Home01Icon } from "@sketchicon/hugeicons";
```

Prefer direct icon imports on servers and in Metro to load only the selected icon.

## Vue and Nuxt

```vue
<script setup>
import Search from "@sketchicon/lucide/icons/search";
import { SketchIcon } from "@sketchicon/vue";
</script>

<template>
  <SketchIcon :icon="Search" :size="20" title="Search" />
</template>
```

## Vanilla JavaScript

```js
import Search from "@sketchicon/lucide/icons/search";
import { createSketchIcon } from "@sketchicon/dom";

document.body.append(createSketchIcon(Search, { title: "Search" }));
```

[Plain HTML without a bundler](https://github.com/MayankBansal12/sketchicon/blob/main/packages/dom/README.md#plain-html)

## React Native and Expo

```tsx
import Search from "@sketchicon/lucide/icons/search";
import { SketchIcon } from "sketchicon/native";

<SketchIcon icon={Search} color="#2563eb" accessibilityLabel="Search" />;
```

Keep Metro package exports enabled. Native strokes default to black.

## Options

The defaults are `size={24}`, `roughness={1.5}`, `strokeWidth={1.5}` and `seed={0}`.
Set roughness between 0 and 2. Use `title` or `aria-label` for meaningful web icons. Unlabeled web icons default to `aria-hidden="true"`.

[Custom geometry](https://github.com/MayankBansal12/sketchicon/blob/main/PRODUCT.md) · [Migration from 0.1](https://github.com/MayankBansal12/sketchicon/blob/main/packages/runtime/MIGRATION.md)
