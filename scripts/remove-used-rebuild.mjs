import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

console.log("Before:", products.length);

// Remove used sneakers (not care products)
const usedSneakerPattern = /used|pre.?owned|worn/i;
const carePattern = /clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|sole|lace|horn|stretch|storage|crate|eraser|foam|cure|wipes|towel|microfiber/i;

const removed = [];
const kept = [];
for (const p of products) {
  const isUsedSneaker = usedSneakerPattern.test(p.title) && !carePattern.test(p.title);
  if (isUsedSneaker) {
    removed.push(p.slug);
    // Also delete its local images
    for (const img of p.images) {
      if (img.url.startsWith("/products/")) {
        const fp = path.join(process.cwd(), "public", img.url);
        if (fs.existsSync(fp)) {
          fs.unlinkSync(fp);
          console.log("  Deleted image:", img.url);
        }
      }
    }
  } else {
    kept.push(p);
  }
}

console.log("\nRemoved products:", removed.length);
removed.forEach(s => console.log("  " + s));

// Count per category after removal
const catCounts = {};
for (const p of kept) {
  catCounts[p.category] = (catCounts[p.category] || 0) + 1;
}
console.log("\nAfter removal:", kept.length);
console.log("Distribution:", JSON.stringify(catCounts));

// Write back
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
console.log("\nDone. Written", kept.length, "products.");
