import { WANOIRO_COLORS, type WanoiroColor, type WanoiroPaletteId } from "wanoiro";

const COLORS_BY_PALETTE = Map.groupBy(WANOIRO_COLORS, function (c) {
  return c.palette;
});

/** Colors of a palette, in the order they are defined */
export function colorsOf(id: WanoiroPaletteId): readonly WanoiroColor[] {
  return COLORS_BY_PALETTE.get(id) ?? [];
}
