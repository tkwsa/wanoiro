import { mkdir, writeFile } from "node:fs/promises";
import { EXTRA_FILES } from "./generators/extras.ts";

const ROOT = new URL("../", import.meta.url);

await Promise.all(
  [...EXTRA_FILES].map(async ([path, content]) => {
    const url = new URL(path, ROOT);
    await mkdir(new URL("./", url), { recursive: true });
    await writeFile(url, content);
  }),
);
console.log(`Generated ${EXTRA_FILES.size} files`);
