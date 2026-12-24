# sketchicon

Hand-drawn icons for React 18 and 19, Next.js, React Native and Expo.
[Browse icons](https://sketchicon.com/#icons) · [Other frameworks](https://github.com/MayankBansal12/sketchicon#installation)

## React

```sh
npm install sketchicon @sketchicon/lucide
```

```tsx
import Search from "@sketchicon/lucide/icons/search";
import { SketchIcon } from "sketchicon";

export function SearchIcon() {
  return <SketchIcon icon={Search} size={20} roughness={1} aria-label="Search" />;
}
```

Pass standard SVG props and a ref to the SVG element. Unlabeled icons are decorative.
Use `title`, `aria-label` or `aria-labelledby` for meaningful icons.

The defaults are `size={24}`, `strokeWidth={1.5}`, `roughness={1.5}` and `seed={0}`.
Set `roughness={0}` for clean strokes or increase it up to `2`.

## Next.js

Use the server entry in a React 19 Server Component.

```tsx
import { SketchIcon } from "sketchicon/server";
```

The server entry accepts serializable SVG props. Use `sketchicon` in a client component for refs or event handlers.

## React Native and Expo

Run `npx sketchicon@latest --lucide` in your app. It installs the runtime, icon pack and `react-native-svg`. To install manually, choose the commands for your project.

**Expo SDK 53+**

```sh
npm install sketchicon @sketchicon/lucide
npx expo install react-native-svg
```

**React Native 0.79+**

```sh
npm install sketchicon @sketchicon/lucide react-native-svg@^15.0.0
```

Choose a [compatible 15.x version](https://github.com/software-mansion/react-native-svg#supported-react-native-versions). For bare apps, run `pod install` in `ios/` for iOS and rebuild the app. Keep Metro package exports enabled.

```tsx
import Search from "@sketchicon/lucide/icons/search";
import { SketchIcon } from "sketchicon/native";

export function SearchIcon() {
  return <SketchIcon icon={Search} color="#2563eb" accessibilityLabel="Search" />;
}
```

Native strokes default to black. `title` is an alias for `accessibilityLabel`. Unlabeled icons are decorative. Props such as `style`, `onPress` and `testID` pass through to `Svg`, which also receives the ref.

## Other imports

- `@sketchicon/hugeicons` supplies the Hugeicons Core Free pack. Prefer direct icon imports in Metro and on servers.
- `sketchicon/core` exports `renderSketch` for custom geometry.
- `sketchicon/runtime` remains available for existing React apps.

[Installer flags](https://github.com/MayankBansal12/sketchicon/blob/main/packages/create-sketchicon/README.md) · [Migrate from 0.1](https://github.com/MayankBansal12/sketchicon/blob/main/packages/runtime/MIGRATION.md)
