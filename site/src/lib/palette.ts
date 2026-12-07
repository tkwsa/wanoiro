import { WANOIRO_COLORS, type WanoiroColor, type WanoiroPaletteId } from "wanoiro";

const COLORS_BY_PALETTE = Map.groupBy(WANOIRO_COLORS, (c) => c.palette);

/** Colors of a palette, in the order they are defined */
export const colorsOf = (id: WanoiroPaletteId): readonly WanoiroColor[] =>
  COLORS_BY_PALETTE.get(id) ?? [];
