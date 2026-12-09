import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab } from "./token.ts";

/**
 * Embeds id, hex and meaning unescaped. Expects ids matching /^[a-z]+$/, #rrggbb hex values,
 * and meanings without newlines or "*\/"; tests/color.test.ts checks this for WANOIRO_COLORS.
 * Theme ids are embedded the same way and must also match /^[a-z]+$/; tests/theme.test.ts checks this.
 */
export const toScss = (colors: readonly WanoiroColor[], themes: readonly WanoiroTheme[]): string =>
  [
    ...colors.map((c) => `$${PREFIX}-${c.id}: ${c.hex}; // ${c.meaning}`),
    "",
    `$${PREFIX}-colors: (`,
    ...colors.map((c) => `  "${c.id}": $${PREFIX}-${c.id},`),
    ");",
    "",
    ...themes.flatMap((t) => [
      `$${PREFIX}-theme-${t.id}: (`,
      ...WANOIRO_THEME_TOKENS.map(
        (token) => `  "${toKebab(token)}": $${PREFIX}-${t.colors[token]},`,
      ),
      ");",
      "",
    ]),
    `$${PREFIX}-themes: (`,
    ...themes.map((t) => `  "${t.id}": $${PREFIX}-theme-${t.id},`),
    ");",
    "",
  ].join("\n");
