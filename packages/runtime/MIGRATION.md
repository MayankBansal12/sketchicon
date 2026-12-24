# Upgrade from SketchIcon 0.1

Since 0.2, Lucide icons live in `@sketchicon/lucide`. In your React or Next.js app, preview the import changes, then apply them.

```sh
npx sketchicon@latest --migrate --lucide --dry-run
npx sketchicon@latest --migrate --lucide
```

```diff
-import { Search, SketchIcon } from "sketchicon";
+import { Search } from "@sketchicon/lucide";
+import { SketchIcon } from "sketchicon";

-import Check from "sketchicon/icons/check";
+import Check from "@sketchicon/lucide/icons/check";
```

The installer also runs the migration automatically when it detects a 0.1 dependency. Your component props and custom geometry stay the same.

If you choose Hugeicons, the installer keeps Lucide for migrated icons. Replace those icons before removing Lucide. The migration only rewrites SketchIcon imports.
