import { WANOIRO_HEX, type WanoiroTheme, type WanoiroThemeToken } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";

/** Palette key for a token. Starship style strings are split on spaces, so snake_case is safest. */
export const toSnake = (token: WanoiroThemeToken): string =>
  token.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

/**
 * Starship palettes, one table per theme (`[palettes.wanoiro-sumi]`). Expects theme ids matching
 * /^[a-z]+$/; tests/theme.test.ts checks this.
 */
export const toStarship = (themes: readonly WanoiroTheme[]): string =>
  [
    "# Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    '# Copy the palettes into starship.toml and pick one with `palette = "wanoiro-sumi"`.',
    "",
    ...themes.flatMap((t) => [
      `[palettes.${PREFIX}-${t.id}]`,
      ...WANOIRO_THEME_TOKENS.map(
        (token) => `${toSnake(token)} = "${WANOIRO_HEX[t.colors[token]]}"`,
      ),
      "",
    ]),
  ].join("\n");
