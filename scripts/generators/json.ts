import type { WanoiroColor } from "../../src/index.ts";

export const toJson = (colors: readonly WanoiroColor[]): string =>
  `${JSON.stringify(colors, null, 2)}\n`;
