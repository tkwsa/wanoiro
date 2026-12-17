import type { WanoiroThemeToken } from "../../src/index.ts";

/** Tokens tinted over the background, for line backgrounds such as diffs that need a hue. */
export const TINTED_TOKENS = [
  "success",
  "warning",
  "error",
] as const satisfies readonly WanoiroThemeToken[];
export type TintedToken = (typeof TINTED_TOKENS)[number];
/** Share of the token in a tint; the rest is the background. */
export const TINT_AMOUNT = 0.25;

export type Highlight = {
  readonly fg?: WanoiroThemeToken;
  readonly bg?: WanoiroThemeToken | { readonly tint: TintedToken };
  readonly sp?: WanoiroThemeToken;
  readonly bold?: true;
  readonly italic?: true;
  readonly underline?: true;
  readonly undercurl?: true;
  readonly strikethrough?: true;
};

function channels(hex: string): readonly number[] {
  return [1, 3, 5].map(function (i) {
    return Number.parseInt(hex.slice(i, i + 2), 16);
  });
}

/** Mixes `amount` of `hex` over `base` in sRGB, returning #rrggbb. */
export function mix(hex: string, base: string, amount: number): string {
  const over = channels(hex);
  const under = channels(base);
  return `#${under
    .map(function (b, i) {
      return Math.round((over[i] ?? b) * amount + b * (1 - amount));
    })
    .map(function (v) {
      return v.toString(16).padStart(2, "0");
    })
    .join("")}`;
}
