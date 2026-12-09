import type { WanoiroId } from "./color.ts";
import type { WanoiroPaletteId } from "./palette-id.ts";
import type { WanoiroThemeId } from "./theme-id.ts";
import type { WanoiroThemeToken } from "./theme-token.ts";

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

export type WanoiroTheme = {
  readonly id: WanoiroThemeId;
  readonly name: string;
  /** English meaning of the theme name */
  readonly meaning: string;
  /** Mood of the theme */
  readonly description: string;
  /** Whether the background is dark or light */
  readonly appearance: "dark" | "light";
  /** Color id for each semantic token. Colors may come from any palette. */
  readonly colors: { readonly [K in WanoiroThemeToken]: WanoiroId };
};
