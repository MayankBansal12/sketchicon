# create-sketchicon

Install a SketchIcon renderer and your choice of Lucide or Hugeicons. Both commands run the same installer.

```sh
npx sketchicon@latest
# Alias
npx create-sketchicon@latest
```

Run it in your app folder. It reads direct dependencies in `package.json` and uses npm, pnpm, Yarn or Bun to update your lockfile.

## Common commands

```sh
# Install one pack in a workspace
npx sketchicon@latest --cwd apps/web --lucide

# Preview an install without changing files
npx sketchicon@latest --framework vue --hugeicons --dry-run

# Install both packs without prompts in CI
npx --yes sketchicon@latest --framework vanilla --all
```

Use `--lucide`, `--hugeicons`, `--all` or `--packs lucide,hugeicons` to skip pack selection. The installer's `--yes` keeps detected packs or defaults to Lucide. An existing pack is never removed.

## Framework detection

Next.js and React Native take precedence over React. Expo takes precedence over React Native. Nuxt uses Vue. For plain JavaScript, pass `--framework vanilla`.

If detection is ambiguous or finds no framework, pass `--framework` with `react`, `next`, `vue`, `preact`, `vanilla`, `react-native` or `expo`. Angular is detected but has no adapter.

Use `--package-manager npm|pnpm|yarn|bun` to override the detected package manager. Run `npx sketchicon@latest --help` for all flags.

[Framework imports](https://github.com/MayankBansal12/sketchicon#installation) · [Migrate from 0.1](https://github.com/MayankBansal12/sketchicon/blob/main/packages/runtime/MIGRATION.md)
