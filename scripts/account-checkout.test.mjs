import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const headerPath = path.join(process.cwd(), "src", "components", "layout", "Header.tsx");
const checkoutPath = path.join(process.cwd(), "src", "components", "cart", "CheckoutPage.tsx");
const authPaths = [
  path.join(process.cwd(), "src", "components", "auth", "LoginForm.tsx"),
  path.join(process.cwd(), "src", "components", "auth", "RegisterForm.tsx"),
];

test("header exposes account entry points on desktop and mobile", () => {
  const header = fs.readFileSync(headerPath, "utf8");

  assert.equal((header.match(/href="\/auth\/login"/g) ?? []).length, 2);
  assert.equal((header.match(/href="\/auth\/register"/g) ?? []).length, 2);
});

test("checkout presents local card fields without retaining card details in application state", () => {
  const checkout = fs.readFileSync(checkoutPath, "utf8");

  for (const label of ["Cardholder Name", "Card Number", "Expiration Date", "CVC"]) {
    assert.match(checkout, new RegExp(label));
  }
  assert.match(checkout, /autoComplete="cc-number"/);
  assert.match(checkout, /new FormData/);
  assert.doesNotMatch(checkout, /cardNumber\s*:/);
  assert.doesNotMatch(checkout, /256-bit SSL encryption/);
});

test("account and checkout surfaces avoid demo-oriented copy", () => {
  for (const filePath of [...authPaths, checkoutPath]) {
    const source = fs.readFileSync(filePath, "utf8");
    assert.doesNotMatch(source, /demo|development|preview/i);
  }
});
