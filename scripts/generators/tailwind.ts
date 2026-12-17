import type { WanoiroColor, WanoiroThemeToken } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab } from "./token.ts";

function colorUtility(c: WanoiroColor): string {
  return `  --color-${c.id}: var(--${PREFIX}-${c.id});`;
}

function tokenUtility(token: WanoiroThemeToken): string {
  return `  --color-${toKebab(token)}: var(--${PREFIX}-${toKebab(token)});`;
}

/**
 * Tailwind CSS v4 theme. Imports the plain CSS so the color and theme variables exist, then maps
 * them to Tailwind color utilities: `bg-shikkoku` for colors and `bg-background` for theme tokens.
 * `@theme inline` keeps the utilities pointing at the variables, so `data-wanoiro-theme` switches
 * the token utilities at runtime.
 */
export function toTailwind(colors: readonly WanoiroColor[]): string {
  return [
    `@import "./${PREFIX}.css";`,
    "",
    "@theme inline {",
    ...colors.map(colorUtility),
    ...WANOIRO_THEME_TOKENS.map(tokenUtility),
    "}",
    "",
  ].join("\n");
}
