import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Remove any product that is a used sneaker (has "used" in title and is clearly a shoe, not a care product)
const toRemove = products.filter(p => {
  const t = p.title.toLowerCase();
  if (!t.includes("used")) return false;
  // If it's clearly a shoe (has size + brand names) and not a care product
  const isShoe = /size\s*\d|nike|jordan|adidas|yeezy|dunk|air max|new balance|gucci|louis vuitton|clear weather|sacai|atmos/i.test(t);
  const isCare = /clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|horn|stretch|storage|eraser|foam|cure|wipe|towel|microfiber/i.test(t);
  return isShoe && !isCare;
});

for (const p of toRemove) {
  console.log("Removing:", p.slug, "|", p.title, "|", p.category);
  for (const img of p.images) {
    if (img.url.startsWith("/products/")) {
      const fp = path.join(process.cwd(), "public", img.url);
      if (fs.existsSync(fp)) {
        fs.unlinkSync(fp);
        console.log("  Deleted:", img.url);
      }
    }
  }
}

const kept = products.filter(p => !toRemove.includes(p));
console.log("\nBefore:", products.length, "After:", kept.length);

const cc = {};
kept.forEach(p => cc[p.category] = (cc[p.category] || 0) + 1);
console.log("Distribution:", JSON.stringify(cc));

// Verify no used sneakers remain
const remaining = kept.filter(p => {
  const t = p.title.toLowerCase();
  if (!t.includes("used")) return false;
  const isShoe = /size\s*\d|nike|jordan|adidas|yeezy|dunk|air max|new balance|gucci|louis vuitton|clear weather|sacai|atmos/i.test(t);
  const isCare = /clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|horn|stretch|storage|eraser|foam|cure|wipe|towel|microfiber/i.test(t);
  return isShoe && !isCare;
});
console.log("Remaining used sneakers:", remaining.length);

const header = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(kept, null, 2)};

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const product = getProductBySlug(slug);
  if (!product) return [];
  return products
    .filter((p) => p.category === product.category && p.slug !== slug)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}
`;

fs.writeFileSync(filePath, header);
console.log("Done.");
