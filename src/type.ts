import type { WanoiroPaletteId } from "./palette-id.ts";

export type WanoiroPalette = {
  readonly id: WanoiroPaletteId;
  readonly name: string;
  /** English meaning of the palette name */
  readonly meaning: string;
  /** What the palette is for */
  readonly description: string;
};

export type WanoiroColor = {
  /** Romanized key used for CSS variables and object keys */
  readonly id: string;
  /** Display name */
  readonly name: string;
  /** English meaning of the traditional name */
  readonly meaning: string;
  readonly palette: WanoiroPaletteId;
  /** #rrggbb */
  readonly hex: `#${string}`;
  /** One-line character of the color */
  readonly summary: string;
  /** Recommended usage */
  readonly usage: string;
};
