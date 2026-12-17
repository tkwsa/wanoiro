import { WANOIRO_THEMES, type WanoiroTheme } from "../../src/index.ts";
import { toNeovim } from "./neovim.ts";
import { toStarship } from "./starship.ts";
import { toTmux } from "./tmux.ts";
import { toThemeName } from "./token.ts";
import { toWezterm } from "./wezterm.ts";

/** One file per theme: [path, content], with the theme name in place of `{name}`. */
function perTheme(
  path: string,
  generate: (theme: WanoiroTheme) => string,
): (readonly [string, string])[] {
  return WANOIRO_THEMES.map(function (t) {
    return [path.replace("{name}", toThemeName(t)), generate(t)] as const;
  });
}

/**
 * Files for tools that read them from the repository rather than from npm: Neovim loads colors/
 * from the plugin's root, and the Starship palettes, WezTerm color schemes and tmux configs are
 * copied by hand.
 * They are committed, and tests/extras.test.ts checks that they match the generators.
 */
export const EXTRA_FILES: ReadonlyMap<string, string> = new Map([
  ...perTheme("colors/{name}.lua", toNeovim),
  ["extras/starship/wanoiro.toml", toStarship(WANOIRO_THEMES)],
  ...perTheme("extras/wezterm/{name}.toml", toWezterm),
  ...perTheme("extras/tmux/{name}.conf", toTmux),
]);
