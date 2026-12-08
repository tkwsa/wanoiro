import type { WanoiroColor } from "../../src/index.ts";
import { PREFIX } from "./prefix.ts";

export const toCss = (colors: readonly WanoiroColor[]): string =>
  [
    ":root {",
    ...colors.map((c) => `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`),
    "}",
    "",
  ].join("\n");
