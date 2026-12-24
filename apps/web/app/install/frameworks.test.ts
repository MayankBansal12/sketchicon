import { expect, it } from "vitest";

import { frameworks, initializeCommand } from "./frameworks";

it.each([
  ["npm", "npx"],
  ["pnpm", "pnpm dlx"],
  ["yarn", "yarn dlx"],
  ["bun", "bunx"],
] as const)("formats %s commands for automatic and explicit framework selection", (manager, runner) => {
  const command = `${runner} sketchicon@latest`;
  expect(initializeCommand(manager, "auto")).toBe(command);
  for (const { id } of frameworks) {
    expect(initializeCommand(manager, id)).toBe(`${command} --framework ${id}`);
  }
});
