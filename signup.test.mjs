import assert from "node:assert/strict";
import { test } from "node:test";
import { validateEmail } from "./signup.mjs";

test("空欄は登録できない", () => {
  for (const email of ["", "  "]) {
    assert.equal(validateEmail(email), "メールアドレスを入力してください");
  }
});

test("形式が正しいメールアドレスは前後に空白があっても登録できる", () => {
  for (const email of [
    "member@example.org",
    "  First.Last+tag@sub.example-site.co.jp  ",
    `member@${"a".repeat(63)}.org`,
  ]) {
    assert.equal(validateEmail(email), "", email);
  }
});

test("メールアドレスの形式が不正な場合は入力の修正を促す", () => {
  for (const email of [
    "member",
    "@example.org",
    "member@",
    "member@@example.org",
    "mem,ber@example.org",
    "mem ber@example.org",
    "member@exam ple.org",
    ".member@example.org",
    "member.@example.org",
    "mem..ber@example.org",
    "member@example",
    "member@.org",
    "member@example.",
    "member@example..org",
    "member@-example.org",
    "member@example-.org",
    `member@${"a".repeat(64)}.org`,
  ]) {
    assert.equal(validateEmail(email), "メールアドレスの形式を確認してください", email);
  }
});
