import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("leather care has fifteen authentic catalog products", () => {
  const source = fs.readFileSync(path.join(process.cwd(), "src", "lib", "data", "products.ts"), "utf8");
  const [, serializedProducts] = source.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/) ?? [];
  const products = JSON.parse(serializedProducts);

  assert.equal(products.filter((product) => product.category === "leather-care").length, 15);
});
