import type { WanoiroTheme, WanoiroThemeToken } from "../../src/index.ts";
import { PREFIX } from "./prefix.ts";

/** Token name as used in CSS custom properties and Sass map keys (e.g. onAccent -> on-accent). */
export function toKebab(token: WanoiroThemeToken): string {
  return token.replace(/[A-Z]/g, function (c) {
    return `-${c.toLowerCase()}`;
  });
}

/** Token name for formats that split on hyphens or spaces, such as Starship styles. */
export function toSnake(token: WanoiroThemeToken): string {
  return toKebab(token).replaceAll("-", "_");
}

/** Name of a theme in tools that list themes by name, such as Neovim, Starship, WezTerm and tmux. */
export function toThemeName(theme: WanoiroTheme): string {
  return `${PREFIX}-${theme.id}`;
}
