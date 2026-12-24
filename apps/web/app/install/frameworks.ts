// Install copy mirrors packages/create-sketchicon: the initializer installs the
// runtime for the detected framework plus only the icon packs the user selects.
// Keep these in sync with lib.ts (frameworkNames, runtimePackages) and main.ts.
export const packageManagers = [
  { id: "pnpm", label: "pnpm", runner: "pnpm dlx" },
  { id: "npm", label: "npm", runner: "npx" },
  { id: "yarn", label: "yarn", runner: "yarn dlx" },
  { id: "bun", label: "bun", runner: "bunx" },
] as const;

export type PackageManagerId = (typeof packageManagers)[number]["id"];

export function packageManagerById(id: PackageManagerId) {
  return packageManagers.find((manager) => manager.id === id) ?? packageManagers[0];
}

export const frameworks = [
  { id: "react", label: "React" },
  { id: "next", label: "Next.js" },
  { id: "vue", label: "Vue / Nuxt" },
  { id: "preact", label: "Preact" },
  { id: "vanilla", label: "Vanilla JavaScript" },
  { id: "react-native", label: "React Native" },
  { id: "expo", label: "Expo" },
] as const;

export type Framework = (typeof frameworks)[number]["id"];
export type InstallTarget = Framework | "auto";

export function initializeCommand(manager: PackageManagerId, framework: InstallTarget) {
  const command = `${packageManagerById(manager).runner} sketchicon@latest`;
  return framework === "auto" ? command : `${command} --framework ${framework}`;
}
