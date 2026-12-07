import { mkdir, rm, writeFile } from "node:fs/promises";
import { WANOIRO_COLORS, type WanoiroColor } from "../src/index.ts";

const OUT_DIR = new URL("../dist/", import.meta.url);
const PREFIX = "wanoiro";

/** Fail the build on malformed data, since ids and hex values are embedded unescaped. */
const validate = (colors: readonly WanoiroColor[]): void => {
  const errors = colors.flatMap((c) => [
    ...(/^[a-z]+$/.test(c.id) ? [] : [`invalid id: ${c.id}`]),
    ...(/^#[0-9a-f]{6}$/.test(c.hex) ? [] : [`invalid hex for ${c.id}: ${c.hex}`]),
    ...(c.meaning.includes("*/") ? [`meaning of ${c.id} must not contain "*/"`] : []),
  ]);
  for (const key of ["id", "hex"] as const) {
    const values = colors.map((c) => c[key]);
    const dups = values.filter((v, i) => values.indexOf(v) !== i);
    if (dups.length > 0) errors.push(`duplicate ${key}: ${[...new Set(dups)].join(", ")}`);
  }
  if (errors.length > 0) throw new Error(`Invalid palette data:\n${errors.join("\n")}`);
};
validate(WANOIRO_COLORS);

const toCss = (colors: readonly WanoiroColor[]): string =>
  [
    ":root {",
    ...colors.map((c) => `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`),
    "}",
    "",
  ].join("\n");

const toScss = (colors: readonly WanoiroColor[]): string =>
  [
    ...colors.map((c) => `$${PREFIX}-${c.id}: ${c.hex}; // ${c.meaning}`),
    "",
    `$${PREFIX}-colors: (`,
    ...colors.map((c) => `  "${c.id}": $${PREFIX}-${c.id},`),
    ");",
    "",
  ].join("\n");

const toJson = (colors: readonly WanoiroColor[]): string => `${JSON.stringify(colors, null, 2)}\n`;

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });
await Promise.all([
  writeFile(new URL(`${PREFIX}.css`, OUT_DIR), toCss(WANOIRO_COLORS)),
  writeFile(new URL(`${PREFIX}.css.d.ts`, OUT_DIR), "export {};\n"),
  writeFile(new URL(`_${PREFIX}.scss`, OUT_DIR), toScss(WANOIRO_COLORS)),
  writeFile(new URL(`${PREFIX}.json`, OUT_DIR), toJson(WANOIRO_COLORS)),
]);
console.log(`Generated ${WANOIRO_COLORS.length} colors into dist/`);
