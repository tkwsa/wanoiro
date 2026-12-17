import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab } from "./token.ts";

function colorVariable(c: WanoiroColor): string {
  return `$${PREFIX}-${c.id}: ${c.hex}; // ${c.meaning}`;
}

function colorEntry(c: WanoiroColor): string {
  return `  "${c.id}": $${PREFIX}-${c.id},`;
}

function themeMap(t: WanoiroTheme): string[] {
  return [
    `$${PREFIX}-theme-${t.id}: (`,
    ...WANOIRO_THEME_TOKENS.map(function (token) {
      return `  "${toKebab(token)}": $${PREFIX}-${t.colors[token]},`;
    }),
    ");",
    "",
  ];
}

function themeEntry(t: WanoiroTheme): string {
  return `  "${t.id}": $${PREFIX}-theme-${t.id},`;
}

/**
 * Embeds id, hex and meaning unescaped. Expects ids matching /^[a-z]+$/, #rrggbb hex values,
 * and meanings without newlines or "*\/"; tests/color.test.ts checks this for WANOIRO_COLORS.
 * Theme ids are embedded the same way and must also match /^[a-z]+$/; tests/theme.test.ts checks this.
 */
export function toScss(colors: readonly WanoiroColor[], themes: readonly WanoiroTheme[]): string {
  return [
    ...colors.map(colorVariable),
    "",
    `$${PREFIX}-colors: (`,
    ...colors.map(colorEntry),
    ");",
    "",
    ...themes.flatMap(themeMap),
    `$${PREFIX}-themes: (`,
    ...themes.map(themeEntry),
    ");",
    "",
  ].join("\n");
}
