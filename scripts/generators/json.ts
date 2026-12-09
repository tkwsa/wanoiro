import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";

export const toJson = (colors: readonly WanoiroColor[]): string =>
  `${JSON.stringify(colors, null, 2)}\n`;

/** Themes map tokens to color ids; look up the hex in the colors JSON. */
export const toThemesJson = (themes: readonly WanoiroTheme[]): string =>
  `${JSON.stringify(themes, null, 2)}\n`;
