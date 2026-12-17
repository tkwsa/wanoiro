import { WANOIRO_HEX, type WanoiroTheme } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { STATE_HIGHLIGHTS, SYNTAX_HIGHLIGHTS } from "./neovim-code.ts";
import { type Highlight, mix, TINT_AMOUNT, TINTED_TOKENS } from "./neovim-highlight.ts";
import { EDITOR_HIGHLIGHTS } from "./neovim-ui.ts";
import { toThemeName } from "./token.ts";

const HIGHLIGHTS: Readonly<Record<string, Highlight>> = {
  ...EDITOR_HIGHLIGHTS,
  ...SYNTAX_HIGHLIGHTS,
  ...STATE_HIGHLIGHTS,
};

// Keys are always quoted: "function" is a token name and a Lua reserved word.
function toLuaValue(value: Highlight[keyof Highlight]): string {
  if (value === true) {
    return "true";
  }
  if (typeof value === "object") {
    return `tint["${value.tint}"]`;
  }
  return `c["${value}"]`;
}

function toLuaTable(highlight: Highlight): string {
  const fields = Object.entries(highlight).map(function ([key, value]) {
    return `${key} = ${toLuaValue(value)}`;
  });
  return `{ ${fields.join(", ")} }`;
}

/**
 * Neovim colorscheme in Lua for `colors/<name>.lua`. Expects theme ids matching /^[a-z]+$/;
 * tests/theme.test.ts checks this.
 */
export function toNeovim(theme: WanoiroTheme): string {
  const background = WANOIRO_HEX[theme.colors.background];
  return [
    "-- Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    'vim.cmd("highlight clear")',
    `vim.o.background = "${theme.appearance}"`,
    `vim.g.colors_name = "${toThemeName(theme)}"`,
    "",
    "local c = {",
    ...WANOIRO_THEME_TOKENS.map(function (token) {
      return `  ["${token}"] = "${WANOIRO_HEX[theme.colors[token]]}",`;
    }),
    "}",
    "",
    "local tint = {",
    ...TINTED_TOKENS.map(function (token) {
      return `  ["${token}"] = "${mix(WANOIRO_HEX[theme.colors[token]], background, TINT_AMOUNT)}",`;
    }),
    "}",
    "",
    "local hl = function(group, opts)",
    "  vim.api.nvim_set_hl(0, group, opts)",
    "end",
    "",
    ...Object.entries(HIGHLIGHTS).map(function ([group, highlight]) {
      return `hl(${JSON.stringify(group)}, ${toLuaTable(highlight)})`;
    }),
    "",
  ].join("\n");
}
