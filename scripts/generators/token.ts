import type { WanoiroTheme, WanoiroThemeToken } from "../../src/index.ts";
import { PREFIX } from "./prefix.ts";

/** Token name as used in CSS custom properties and Sass map keys (e.g. onAccent -> on-accent). */
export const toKebab = (token: WanoiroThemeToken): string =>
  token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Token name for formats that split on hyphens or spaces, such as Starship styles. */
export const toSnake = (token: WanoiroThemeToken): string => toKebab(token).replaceAll("-", "_");

/** Name of a theme in tools that list themes by name, such as Neovim, Starship, WezTerm and tmux. */
export const toThemeName = (theme: WanoiroTheme): string => `${PREFIX}-${theme.id}`;
