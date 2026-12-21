import assert from "node:assert/strict";
import { test } from "node:test";
import { validateEmail } from "./signup.mjs";

test("空欄は登録できない", () => {
  assert.ok(validateEmail("  "));
});

test("メールアドレスを入力して登録できる", () => {
  assert.equal(validateEmail("member@example.org"), "");
});
