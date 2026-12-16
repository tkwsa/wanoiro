import { WANOIRO_HEX, type WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { toSnake, toThemeName } from "./token.ts";

function paletteTable(t: WanoiroTheme): string[] {
  return [
    `[palettes.${toThemeName(t)}]`,
    ...WANOIRO_THEME_TOKENS.map(function (token) {
      return `${toSnake(token)} = "${WANOIRO_HEX[t.colors[token]]}"`;
    }),
    "",
  ];
}

/**
 * Starship palettes, one table per theme (`[palettes.wanoiro-sumi]`). Expects theme ids matching
 * /^[a-z]+$/; tests/theme.test.ts checks this.
 */
export function toStarship(themes: readonly WanoiroTheme[]): string {
  return [
    "# Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    '# Copy the palettes into starship.toml and pick one with `palette = "wanoiro-sumi"`.',
    "",
    ...themes.flatMap(paletteTable),
  ].join("\n");
}
