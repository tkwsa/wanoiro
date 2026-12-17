import { WANOIRO_HEX, type WanoiroTheme, type WanoiroThemeToken } from "../../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../../src/theme-token.ts";
import { PREFIX } from "./prefix.ts";
import { toKebab, toThemeName } from "./token.ts";

/** A tmux style: foreground and background tokens plus attributes such as bold. */
type Style = readonly [fg: WanoiroThemeToken, bg?: WanoiroThemeToken, ...attrs: string[]];

/**
 * Style options: [option, style]. The status line sits on the surface like WezTerm's tab bar,
 * and the current window, copy mode and searches follow the Neovim colorscheme (Visual, Search,
 * IncSearch). Needs tmux 3.2 for the copy-mode match styles.
 */
const STYLES = [
  ["status-style", ["foreground", "surface"]],
  ["window-status-style", ["muted", "surface"]],
  ["window-status-current-style", ["foreground", "selection", "bold"]],
  ["window-status-activity-style", ["warning", "surface"]],
  ["window-status-bell-style", ["error", "surface", "bold"]],
  ["pane-border-style", ["border"]],
  ["pane-active-border-style", ["accent"]],
  ["mode-style", ["foreground", "selection"]],
  ["message-style", ["foreground", "surface"]],
  ["message-command-style", ["foreground", "surface"]],
  ["copy-mode-match-style", ["background", "secondary"]],
  ["copy-mode-current-match-style", ["onAccent", "accent"]],
] as const satisfies readonly (readonly [string, Style])[];

/** Color options: [option, token]. */
const COLOURS = [
  ["display-panes-colour", "muted"],
  ["display-panes-active-colour", "accent"],
  ["clock-mode-colour", "accent"],
] as const satisfies readonly (readonly [string, WanoiroThemeToken])[];

/** Name of the user option holding a token's color, read in formats as #{@wanoiro-on-accent}. */
export function toTmuxOption(token: WanoiroThemeToken): string {
  return `@${PREFIX}-${toKebab(token)}`;
}

/**
 * tmux config, one file per theme, loaded with `source-file`. It sets the built-in styles and
 * stores every token in a user option, so status-left and status-right can use the colors.
 */
export function toTmux(theme: WanoiroTheme): string {
  function hex(token: WanoiroThemeToken): string {
    return WANOIRO_HEX[theme.colors[token]];
  }
  function style([fg, bg, ...attrs]: Style): string {
    return [`fg=${hex(fg)}`, ...(bg ? [`bg=${hex(bg)}`] : []), ...attrs].join(",");
  }
  return [
    "# Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    `# Load it from tmux.conf with \`source-file ~/.config/tmux/${toThemeName(theme)}.conf\`.`,
    "",
    `# Token colors, for your own formats: #[fg=#{${toTmuxOption("accent")}}]`,
    ...WANOIRO_THEME_TOKENS.map(function (token) {
      return `set -g ${toTmuxOption(token)} "${hex(token)}"`;
    }),
    "",
    ...STYLES.map(function ([option, s]) {
      return `set -g ${option} "${style(s)}"`;
    }),
    ...COLOURS.map(function ([option, token]) {
      return `set -g ${option} "${hex(token)}"`;
    }),
    "",
  ].join("\n");
}
