import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";

export function toJson(colors: readonly WanoiroColor[]): string {
  return `${JSON.stringify(colors, null, 2)}\n`;
}

/** Themes map tokens to color ids; look up the hex in the colors JSON. */
export function toThemesJson(themes: readonly WanoiroTheme[]): string {
  return `${JSON.stringify(themes, null, 2)}\n`;
}
