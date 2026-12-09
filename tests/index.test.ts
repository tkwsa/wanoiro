import assert from "node:assert/strict";
import { describe, test } from "node:test";
import * as api from "../src/index.ts";

const API_KEYS = ["WANOIRO_COLORS", "WANOIRO_HEX", "WANOIRO_PALETTES", "WANOIRO_THEMES"].sort();

describe("api", () => {
  const apiKeys = Object.keys(api).sort();
  test("api に変更がないこと", () => {
    assert.deepEqual(apiKeys, API_KEYS);
  });
});
