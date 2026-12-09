import { mkdir, rm, writeFile } from "node:fs/promises";
import { WANOIRO_COLORS, WANOIRO_THEMES } from "../src/index.ts";
import { toCss } from "./generators/css.ts";
import { toJson, toThemesJson } from "./generators/json.ts";
import { PREFIX } from "./generators/prefix.ts";
import { toScss } from "./generators/scss.ts";
import { toTailwind } from "./generators/tailwind.ts";

// Color data is validated by the tests in tests/, not at build time.
const OUT_DIR = new URL("../dist/", import.meta.url);

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });
await Promise.all([
  writeFile(new URL(`${PREFIX}.css`, OUT_DIR), toCss(WANOIRO_COLORS, WANOIRO_THEMES)),
  writeFile(new URL(`${PREFIX}.css.d.ts`, OUT_DIR), "export {};\n"),
  writeFile(new URL(`_${PREFIX}.scss`, OUT_DIR), toScss(WANOIRO_COLORS, WANOIRO_THEMES)),
  writeFile(new URL(`${PREFIX}.tailwind.css`, OUT_DIR), toTailwind(WANOIRO_COLORS)),
  writeFile(new URL(`${PREFIX}.json`, OUT_DIR), toJson(WANOIRO_COLORS)),
  writeFile(new URL(`${PREFIX}-themes.json`, OUT_DIR), toThemesJson(WANOIRO_THEMES)),
]);
console.log(
  `Generated ${WANOIRO_COLORS.length} colors and ${WANOIRO_THEMES.length} themes into dist/`,
);
