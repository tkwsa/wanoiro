import { mkdir, writeFile } from "node:fs/promises";
import { EXTRA_FILES } from "./generators/extras.ts";

const ROOT = new URL("../", import.meta.url);

async function writeExtra([path, content]: readonly [string, string]): Promise<void> {
  const url = new URL(path, ROOT);
  await mkdir(new URL("./", url), { recursive: true });
  await writeFile(url, content);
}

await Promise.all([...EXTRA_FILES].map(writeExtra));
console.log(`Generated ${EXTRA_FILES.size} files`);
