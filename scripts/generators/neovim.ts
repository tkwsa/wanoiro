import { WANOIRO_HEX, type WanoiroTheme, type WanoiroThemeToken } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { toThemeName } from "./token.ts";

/** Tokens tinted over the background, for line backgrounds such as diffs that need a hue. */
const TINTED_TOKENS = [
  "success",
  "warning",
  "error",
] as const satisfies readonly WanoiroThemeToken[];
type TintedToken = (typeof TINTED_TOKENS)[number];
/** Share of the token in a tint; the rest is the background. */
const TINT_AMOUNT = 0.25;

type Highlight = {
  readonly fg?: WanoiroThemeToken;
  readonly bg?: WanoiroThemeToken | { readonly tint: TintedToken };
  readonly sp?: WanoiroThemeToken;
  readonly bold?: true;
  readonly italic?: true;
  readonly underline?: true;
  readonly undercurl?: true;
  readonly strikethrough?: true;
};

/** Highlight groups by theme token. Tree-sitter and LSP groups link to these by default. */
const HIGHLIGHTS: Readonly<Record<string, Highlight>> = {
  // Editor
  Normal: { fg: "foreground", bg: "background" },
  NormalFloat: { fg: "foreground", bg: "surface" },
  FloatBorder: { fg: "border", bg: "surface" },
  FloatTitle: { fg: "accent", bg: "surface", bold: true },
  Cursor: { fg: "background", bg: "foreground" },
  lCursor: { fg: "background", bg: "foreground" },
  CursorLine: { bg: "surface" },
  CursorColumn: { bg: "surface" },
  ColorColumn: { bg: "surface" },
  CursorLineNr: { fg: "accent", bold: true },
  LineNr: { fg: "muted" },
  SignColumn: { bg: "background" },
  FoldColumn: { fg: "muted", bg: "background" },
  Folded: { fg: "muted", bg: "surface" },
  Visual: { bg: "selection" },
  Search: { fg: "background", bg: "secondary" },
  IncSearch: { fg: "onAccent", bg: "accent" },
  CurSearch: { fg: "onAccent", bg: "accent" },
  Substitute: { fg: "onAccent", bg: "accent" },
  MatchParen: { bg: "selection", bold: true },
  Pmenu: { fg: "foreground", bg: "surface" },
  PmenuSel: { bg: "selection", bold: true },
  PmenuSbar: { bg: "surface" },
  PmenuThumb: { bg: "border" },
  StatusLine: { fg: "foreground", bg: "surface" },
  StatusLineNC: { fg: "muted", bg: "surface" },
  TabLine: { fg: "muted", bg: "surface" },
  TabLineSel: { fg: "foreground", bg: "background", bold: true },
  TabLineFill: { bg: "surface" },
  WinSeparator: { fg: "border" },
  WinBar: { fg: "foreground", bg: "background", bold: true },
  WinBarNC: { fg: "muted", bg: "background" },
  QuickFixLine: { bg: "selection", bold: true },
  Conceal: { fg: "muted" },
  NonText: { fg: "border" },
  Whitespace: { fg: "border" },
  EndOfBuffer: { fg: "background" },
  Directory: { fg: "function" },
  Title: { fg: "accent", bold: true },
  Question: { fg: "info" },
  MoreMsg: { fg: "info" },
  ModeMsg: { fg: "foreground", bold: true },
  ErrorMsg: { fg: "error" },
  WarningMsg: { fg: "warning" },
  OkMsg: { fg: "success" },
  SpellBad: { sp: "error", undercurl: true },
  SpellCap: { sp: "warning", undercurl: true },
  SpellLocal: { sp: "info", undercurl: true },
  SpellRare: { sp: "secondary", undercurl: true },
  // Syntax
  Comment: { fg: "comment", italic: true },
  Constant: { fg: "number" },
  String: { fg: "string" },
  Character: { fg: "string" },
  Number: { fg: "number" },
  Boolean: { fg: "number" },
  Float: { fg: "number" },
  Identifier: { fg: "foreground" },
  Function: { fg: "function" },
  Statement: { fg: "keyword" },
  Keyword: { fg: "keyword" },
  Conditional: { fg: "keyword" },
  Repeat: { fg: "keyword" },
  Label: { fg: "keyword" },
  Exception: { fg: "keyword" },
  Operator: { fg: "foreground" },
  PreProc: { fg: "keyword" },
  Type: { fg: "type" },
  Special: { fg: "secondary" },
  Delimiter: { fg: "muted" },
  Underlined: { underline: true },
  Error: { fg: "error" },
  Todo: { fg: "onAccent", bg: "accent", bold: true },
  "@variable": { fg: "foreground" },
  "@property": { fg: "foreground" },
  "@punctuation": { fg: "muted" },
  // Diagnostics
  DiagnosticError: { fg: "error" },
  DiagnosticWarn: { fg: "warning" },
  DiagnosticInfo: { fg: "info" },
  DiagnosticHint: { fg: "muted" },
  DiagnosticOk: { fg: "success" },
  DiagnosticUnderlineError: { sp: "error", undercurl: true },
  DiagnosticUnderlineWarn: { sp: "warning", undercurl: true },
  DiagnosticUnderlineInfo: { sp: "info", undercurl: true },
  DiagnosticUnderlineHint: { sp: "muted", undercurl: true },
  DiagnosticUnderlineOk: { sp: "success", undercurl: true },
  DiagnosticDeprecated: { sp: "muted", strikethrough: true },
  // Diffs
  Added: { fg: "success" },
  Changed: { fg: "warning" },
  Removed: { fg: "error" },
  DiffAdd: { bg: { tint: "success" } },
  DiffChange: { bg: { tint: "warning" } },
  DiffDelete: { fg: "error", bg: { tint: "error" } },
  DiffText: { bg: "selection" },
};

// Keys are always quoted: "function" is a token name and a Lua reserved word.
const toLuaValue = (value: Highlight[keyof Highlight]): string => {
  if (value === true) return "true";
  if (typeof value === "object") return `tint["${value.tint}"]`;
  return `c["${value}"]`;
};

const toLuaTable = (highlight: Highlight): string => {
  const fields = Object.entries(highlight).map(([key, value]) => `${key} = ${toLuaValue(value)}`);
  return `{ ${fields.join(", ")} }`;
};

const channels = (hex: string): readonly number[] =>
  [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

/** Mixes `amount` of `hex` over `base` in sRGB, returning #rrggbb. */
export const mix = (hex: string, base: string, amount: number): string => {
  const over = channels(hex);
  const under = channels(base);
  return `#${under
    .map((b, i) => Math.round((over[i] ?? b) * amount + b * (1 - amount)))
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")}`;
};

/**
 * Neovim colorscheme in Lua for `colors/<name>.lua`. Expects theme ids matching /^[a-z]+$/;
 * tests/theme.test.ts checks this.
 */
export const toNeovim = (theme: WanoiroTheme): string =>
  [
    "-- Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    'vim.cmd("highlight clear")',
    `vim.o.background = "${theme.appearance}"`,
    `vim.g.colors_name = "${toThemeName(theme)}"`,
    "",
    "local c = {",
    ...WANOIRO_THEME_TOKENS.map(
      (token) => `  ["${token}"] = "${WANOIRO_HEX[theme.colors[token]]}",`,
    ),
    "}",
    "",
    "local tint = {",
    ...TINTED_TOKENS.map((token) => {
      const hex = WANOIRO_HEX[theme.colors[token]];
      const background = WANOIRO_HEX[theme.colors.background];
      return `  ["${token}"] = "${mix(hex, background, TINT_AMOUNT)}",`;
    }),
    "}",
    "",
    "local hl = function(group, opts)",
    "  vim.api.nvim_set_hl(0, group, opts)",
    "end",
    "",
    ...Object.entries(HIGHLIGHTS).map(
      ([group, highlight]) => `hl(${JSON.stringify(group)}, ${toLuaTable(highlight)})`,
    ),
    "",
  ].join("\n");
