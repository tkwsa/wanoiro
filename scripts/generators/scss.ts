import type { WanoiroColor } from "../../src/index.ts";
import { PREFIX } from "./prefix.ts";

export const toScss = (colors: readonly WanoiroColor[]): string =>
  [
    ...colors.map((c) => `$${PREFIX}-${c.id}: ${c.hex}; // ${c.meaning}`),
    "",
    `$${PREFIX}-colors: (`,
    ...colors.map((c) => `  "${c.id}": $${PREFIX}-${c.id},`),
    ");",
    "",
  ].join("\n");
