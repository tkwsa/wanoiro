export const WANOIRO_THEME_TOKENS = [
  // Ground
  "background",
  "surface",
  "selection",
  "border",
  // Text
  "foreground",
  "muted",
  "comment",
  // Accents
  "accent",
  "secondary",
  "onAccent",
  // States
  "error",
  "warning",
  "success",
  "info",
  // Syntax
  "keyword",
  "string",
  "function",
  "number",
  "type",
] as const;
export type WanoiroThemeToken = (typeof WANOIRO_THEME_TOKENS)[number];
