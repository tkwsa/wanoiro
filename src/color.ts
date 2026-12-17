import { HOMURA_COLORS } from "./colors/homura.ts";
import { KASUMI_COLORS } from "./colors/kasumi.ts";
import { KOMOREBI_COLORS } from "./colors/komorebi.ts";
import { MINORI_COLORS } from "./colors/minori.ts";
import { SUMI_COLORS } from "./colors/sumi.ts";
import type { WanoiroColor } from "./type.ts";

export const WANOIRO_COLORS = [
  ...SUMI_COLORS,
  ...KASUMI_COLORS,
  ...HOMURA_COLORS,
  ...MINORI_COLORS,
  ...KOMOREBI_COLORS,
] as const satisfies readonly WanoiroColor[];

export type WanoiroId = (typeof WANOIRO_COLORS)[number]["id"];

function toHexEntry(c: WanoiroColor): readonly [string, string] {
  return [c.id, c.hex];
}

/** Hex lookup by id (e.g. `WANOIRO_HEX.aiiro` -> `"#165e83"`) */
export const WANOIRO_HEX = Object.fromEntries(WANOIRO_COLORS.map(toHexEntry)) as {
  readonly [K in WanoiroId]: Extract<(typeof WANOIRO_COLORS)[number], { id: K }>["hex"];
};
