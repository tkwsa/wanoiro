import { WANOIRO_THEMES } from "../../src/index.ts";
import { toNeovim } from "./neovim.ts";
import { toStarship } from "./starship.ts";
import { toThemeName } from "./token.ts";

/**
 * Files for tools that read them from the repository rather than from npm: Neovim loads colors/
 * from the plugin's root, and the Starship palettes are copied by hand. They are committed, and
 * tests/extras.test.ts checks that they match the generators.
 */
export const EXTRA_FILES: ReadonlyMap<string, string> = new Map([
  ...WANOIRO_THEMES.map((t) => [`colors/${toThemeName(t)}.lua`, toNeovim(t)] as const),
  ["extras/starship/wanoiro.toml", toStarship(WANOIRO_THEMES)],
]);
