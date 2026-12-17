import { WANOIRO_HEX, type WanoiroTheme, type WanoiroThemeToken } from "../../src/index.ts";
import { toThemeName } from "./token.ts";

/**
 * Blue and magenta per appearance: no token stands for them, and programs pick ANSI colors by
 * hue (blue directories, red deletions), so they stay fixed. Light enough on dark grounds, deep
 * enough on light ones. Cyan is the same in both.
 */
const FIXED_HUES = {
  dark: { blue: WANOIRO_HEX.fujiiro, magenta: WANOIRO_HEX.botaniro },
  light: { blue: WANOIRO_HEX.ruriiro, magenta: WANOIRO_HEX.nasukon },
} as const satisfies Record<WanoiroTheme["appearance"], Record<"blue" | "magenta", string>>;
const CYAN = WANOIRO_HEX.asagiiro;

/** Retro tab bar sections: [name, background token, text token]. */
const TABS = [
  ["active_tab", "background", "foreground"],
  ["inactive_tab", "surface", "muted"],
  ["inactive_tab_hover", "selection", "foreground"],
  ["new_tab", "surface", "muted"],
  ["new_tab_hover", "selection", "foreground"],
] as const satisfies readonly (readonly [string, WanoiroThemeToken, WanoiroThemeToken])[];

/**
 * WezTerm color scheme in TOML, one file per theme. WezTerm reads it from a directory in
 * `color_scheme_dirs` (by default `~/.config/wezterm/colors`) and lists it under
 * `metadata.name`. Expects theme ids matching /^[a-z]+$/; tests/theme.test.ts checks this.
 */
export function toWezterm(theme: WanoiroTheme): string {
  const name = toThemeName(theme);
  const dark = theme.appearance === "dark";
  function hex(token: WanoiroThemeToken): string {
    return WANOIRO_HEX[theme.colors[token]];
  }
  // Black and white follow the ground and text. Bright black is the gray that shells use for
  // hints and suggestions; red, green and yellow are the state tokens.
  function ansi(bright: boolean): readonly string[] {
    return [
      hex(bright ? "muted" : dark ? "surface" : "foreground"),
      hex("error"),
      hex("success"),
      hex("warning"),
      FIXED_HUES[theme.appearance].blue,
      FIXED_HUES[theme.appearance].magenta,
      CYAN,
      hex(dark ? "foreground" : bright ? "background" : "surface"),
    ];
  }
  function quoted(value: string): string {
    return `"${value}"`;
  }
  function entry(key: string, token: WanoiroThemeToken): string {
    return `${key} = ${quoted(hex(token))}`;
  }
  return [
    "# Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.",
    `# Put this file in ~/.config/wezterm/colors and set config.color_scheme = "${name}".`,
    "",
    "[metadata]",
    `name = ${quoted(name)}`,
    'origin_url = "https://github.com/tkwsa/wanoiro"',
    "",
    "[colors]",
    entry("foreground", "foreground"),
    entry("background", "background"),
    entry("cursor_bg", "accent"),
    entry("cursor_fg", "onAccent"),
    entry("cursor_border", "accent"),
    entry("compose_cursor", "secondary"),
    entry("selection_bg", "selection"),
    entry("selection_fg", "foreground"),
    entry("scrollbar_thumb", "border"),
    entry("split", "border"),
    `ansi = [${ansi(false).map(quoted).join(", ")}]`,
    `brights = [${ansi(true).map(quoted).join(", ")}]`,
    "",
    "[colors.tab_bar]",
    entry("background", "surface"),
    ...TABS.flatMap(function ([section, bg, fg]) {
      return ["", `[colors.tab_bar.${section}]`, entry("bg_color", bg), entry("fg_color", fg)];
    }),
    "",
  ].join("\n");
}
