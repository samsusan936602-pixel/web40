import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("policy audit resolves shared configuration when checking the footer and warranty", () => {
  const output = execFileSync(process.execPath, ["scripts/check-policies.mjs"], {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  for (const expected of [
    "Do Not Sell link: true",
    "Prop 65 link: true",
    "Cookie Policy link: true",
    "Accessibility link: true",
    "Electronic warranty: true",
  ]) {
    assert.match(output, new RegExp(expected.replace(/[.?]/g, "\\$&")));
  }
});

test("payment marks use a shared polished card treatment", () => {
  const paymentIcons = fs.readFileSync(
    path.join(process.cwd(), "src", "components", "payment", "PaymentIcons.tsx"),
    "utf8",
  );

  assert.match(paymentIcons, /const paymentIconClass/);
  assert.equal((paymentIcons.match(/className=\{paymentIconClass\}/g) ?? []).length, 7);
});

test("the product audit only flags standalone demo and preview terms", () => {
  const audit = fs.readFileSync(path.join(process.cwd(), "scripts", "audit.mjs"), "utf8");

  assert.match(audit, /\\b\(demo\|preview\|test product\|lorem ipsum\)\\b/i);
});

test("the product audit does not misclassify the Suede Revive System", () => {
  const output = execFileSync(process.execPath, ["scripts/audit.mjs"], {
    cwd: process.cwd(),
    encoding: "utf8",
  });

  assert.match(output, /Products with demo\/preview text: 0/);
});
