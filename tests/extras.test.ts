import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, test } from "node:test";
import { EXTRA_FILES } from "../scripts/generators/extras.ts";

describe("コミット済みの生成物", () => {
  for (const [path, content] of EXTRA_FILES) {
    test(`${path} がジェネレーターの出力と一致する（ずれたら pnpm build:extras）`, async () => {
      const committed = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
      assert.equal(committed, content);
    });
  }
});
