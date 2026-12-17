import type { Highlight } from "./neovim-highlight.ts";

/** Syntax groups by theme token. Tree-sitter and LSP groups link to these by default. */
export const SYNTAX_HIGHLIGHTS: Readonly<Record<string, Highlight>> = {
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
};

/** Diagnostic and diff groups by theme token. */
export const STATE_HIGHLIGHTS: Readonly<Record<string, Highlight>> = {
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
