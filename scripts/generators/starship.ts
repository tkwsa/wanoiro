import { WANOIRO_HEX, type WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { toSnake, toThemeName } from "./token.ts";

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
      `[palettes.${toThemeName(t)}]`,
      ...WANOIRO_THEME_TOKENS.map(
        (token) => `${toSnake(token)} = "${WANOIRO_HEX[t.colors[token]]}"`,
      ),
      "",
    ]),
  ].join("\n");
