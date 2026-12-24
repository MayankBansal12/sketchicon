# Development and testing

Use the Node version in [.nvmrc](.nvmrc). Published packages require Node 20.11.1 or newer.

```sh
nvm use
npm ci
npm run dev
```

## Before opening a PR

Run `npm run check` to build the workspace, check types, run unit tests and verify the packed packages and website. Consumer tests install dependencies from npm in temporary directories.

CI also runs two browser suites. Run them locally after the build.

```sh
npx playwright install chromium --only-shell
npm run test:consumer
npm run verify:adapters:browser
```

## Run a single check

Run `npm run build` first when testing generated files or packed packages.

| Command | What it checks |
| --- | --- |
| `npm test` | Renderer, adapters, installer and migration |
| `npm run verify:catalog` | Generated geometry and exclusions |
| `npm run verify:package` | Exports, types, binaries and dependencies |
| `npm run verify:distribution` | Tarball contents, size and import budgets |
| `npm run verify:installer` | Both CLI commands, detection, overrides, workspaces and 0.1 migration |
| `npm run verify:consumer` | TypeScript imports, React 18/19, Server Components, Vue templates and SSR |
| `npm run verify:bundle` | Tree shaking and bundle sizes |
| `npm run verify:frameworks` | Vite, Vue, React Router and Next.js builds |
| `npm run verify:adapters` | Preact and vanilla installs without React, SSR, DOM updates and browser modules |
| `npm run verify:native` | Native types, Jest rendering and Metro exports for Android, iOS and web |
| `npm run verify:web` | Prerendered HTML, lazy chunks, docs and catalog links |
| [`npm run test:consumer`](tests/consumer/README.md) | CLI installs and rendering in Chromium with Vite and Next.js |
| `npm run verify:adapters:browser` | Preact hydration, SVG refs and events, vanilla updates and plain HTML |

The native fixtures cover Expo 53 / React Native 0.79 and Expo 57 / React Native 0.86. Test native builds and screen readers on a device or simulator separately. See [the Jest configuration](tests/native/jest.config.cjs) for the ESM dependencies that need transforming.

## Release

1. Update the eight public package versions, their exact `@sketchicon/core` pins and `package-lock.json` together.
2. Run `npm run release:verify -- vX.Y.Z` with the proposed tag. It checks version alignment and availability on npm.
3. Check the packed READMEs and wait for both CI jobs. Pushing a `vX.Y.Z` tag starts [publication](.github/workflows/publish.yml). Stable versions use `latest`.
4. Check the registry test at the end of the workflow. To repeat it, run `npm run verify:registry -- X.Y.Z`.

If a publish stops midway, check which packages reached npm before retrying. npm cannot replace a published version.
