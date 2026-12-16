import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab } from "./token.ts";

function colorLine(c: WanoiroColor): string {
  return `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`;
}

function themeBlock(t: WanoiroTheme): string[] {
  return [
    `[data-${PREFIX}-theme="${t.id}"] {`,
    `  color-scheme: ${t.appearance};`,
    ...WANOIRO_THEME_TOKENS.map(function (token) {
      return `  --${PREFIX}-${toKebab(token)}: var(--${PREFIX}-${t.colors[token]});`;
    }),
    "}",
    "",
  ];
}

/**
 * Embeds id, hex and meaning unescaped. Expects ids matching /^[a-z]+$/, #rrggbb hex values,
 * and meanings without newlines or "*\/"; tests/color.test.ts checks this for WANOIRO_COLORS.
 * Theme ids are embedded the same way and must also match /^[a-z]+$/; tests/theme.test.ts checks this.
 * Theme tokens refer to the color variables, so a theme follows a color's hex changed at build time.
 */
export function toCss(colors: readonly WanoiroColor[], themes: readonly WanoiroTheme[]): string {
  return [":root {", ...colors.map(colorLine), "}", "", ...themes.flatMap(themeBlock)].join("\n");
}
