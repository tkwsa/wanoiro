import type { WANOIRO_THEME_IDS } from "./theme-id.ts";
import { HOMURA_THEME } from "./themes/homura.ts";
import { KASUMI_THEME } from "./themes/kasumi.ts";
import { KOMOREBI_THEME } from "./themes/komorebi.ts";
import { MINORI_THEME } from "./themes/minori.ts";
import { SUMI_THEME } from "./themes/sumi.ts";
import type { WanoiroTheme } from "./type.ts";
import type { Assert, Equals } from "./type-assert.ts";

export const WANOIRO_THEMES = [
  SUMI_THEME,
  KASUMI_THEME,
  HOMURA_THEME,
  MINORI_THEME,
  KOMOREBI_THEME,
] as const satisfies readonly WanoiroTheme[];

type _WanoiroThemeIdCheck = Assert<
  Equals<(typeof WANOIRO_THEME_IDS)[number], (typeof WANOIRO_THEMES)[number]["id"]>
>;
