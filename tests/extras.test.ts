import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { describe, test } from "node:test";
import { EXTRA_FILES } from "../scripts/generators/extras.ts";

const ROOT = new URL("../", import.meta.url);
const EXTRA_DIRS = ["colors", "extras/starship", "extras/tmux", "extras/wezterm"];

describe("コミット済みの生成物", () => {
  for (const [path, content] of EXTRA_FILES) {
    test(`${path} がジェネレーターの出力と一致する（ずれたら pnpm build:extras）`, async () => {
      const committed = await readFile(new URL(path, ROOT), "utf8");
      assert.equal(committed, content);
    });
  }

  test("ジェネレーターが出さない古いファイルが残っていない", async () => {
    const committed = (
      await Promise.all(
        EXTRA_DIRS.map(async (dir) =>
          (await readdir(new URL(`${dir}/`, ROOT))).map((name) => `${dir}/${name}`),
        ),
      )
    ).flat();
    assert.deepEqual(committed.sort(), [...EXTRA_FILES.keys()].sort());
  });
});
