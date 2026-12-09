/**
 * Theme ids share their names with the palettes each theme is built around, but are kept as a
 * separate list: a theme may draw on any palette, and the two sets are free to diverge.
 */
export const WANOIRO_THEME_IDS = ["sumi", "kasumi", "homura", "minori", "komorebi"] as const;
export type WanoiroThemeId = (typeof WANOIRO_THEME_IDS)[number];
