# @sketchicon/vue

Hand-drawn SVG icons for Vue 3.3+ and Nuxt.

```sh
npm install @sketchicon/vue @sketchicon/lucide
```

```vue
<script setup>
import { SketchIcon } from "@sketchicon/vue";
import Search from "@sketchicon/lucide/icons/search";
</script>

<template>
  <SketchIcon :icon="Search" :size="20" :roughness="1" title="Search" />
</template>
```

SVG attributes and event listeners pass through to the rendered element. Give meaningful icons a `title`, `aria-label` or `aria-labelledby`. Unlabeled icons are decorative.

[Drawing options](https://github.com/MayankBansal12/sketchicon#drawing-options) · [Browse icons](https://sketchicon.com/#icons)
