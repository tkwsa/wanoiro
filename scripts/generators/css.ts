import type { WanoiroColor, WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab } from "./token.ts";

/**
 * Embeds id, hex and meaning unescaped. Expects ids matching /^[a-z]+$/, #rrggbb hex values,
 * and meanings without newlines or "*\/"; tests/color.test.ts checks this for WANOIRO_COLORS.
 * Theme tokens refer to the color variables, so a theme follows any change to a color's hex.
 */
export const toCss = (colors: readonly WanoiroColor[], themes: readonly WanoiroTheme[]): string =>
  [
    ":root {",
    ...colors.map((c) => `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`),
    "}",
    "",
    ...themes.flatMap((t) => [
      `[data-${PREFIX}-theme="${t.id}"] {`,
      `  color-scheme: ${t.appearance};`,
      ...WANOIRO_THEME_TOKENS.map(
        (token) => `  --${PREFIX}-${toKebab(token)}: var(--${PREFIX}-${t.colors[token]});`,
      ),
      "}",
      "",
    ]),
  ].join("\n");
