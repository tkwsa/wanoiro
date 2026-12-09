import type { WanoiroThemeToken } from "../../src/index.ts";

/** Token name as used in CSS custom properties and Sass map keys (e.g. onAccent -> on-accent). */
export const toKebab = (token: WanoiroThemeToken): string =>
  token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
