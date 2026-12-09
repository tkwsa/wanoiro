import type { WanoiroColor } from "../../src/index.ts";
import { PREFIX } from "./prefix.ts";

/**
 * Embeds id, hex and meaning unescaped. Expects ids matching /^[a-z]+$/, #rrggbb hex values,
 * and meanings without newlines or "*\/"; tests/color.test.ts checks this for WANOIRO_COLORS.
 */
export const toCss = (colors: readonly WanoiroColor[]): string =>
  [
    ":root {",
    ...colors.map((c) => `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`),
    "}",
    "",
  ].join("\n");
