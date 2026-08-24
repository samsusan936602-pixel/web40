import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Remove ALL sneakers (new or used) that are not care products
// Sneaker = has brand name + size in title, but no care-related keyword
const sneakerBrands = /nike|jordan|adidas|yeezy|dunk|air max|air force|gucci|louis vuitton|clear weather|sacai|atmos|birckenstock|brickenstock|new balance|converse|vans|puma|reebok/i;
const careKeywords = /clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|sole|lace|horn|stretch|storage|eraser|foam|cure|wipe|towel|microfiber|suede|leather|deodor|treatment|protect|refresh|polish|wax|cream|organiz|crate|drying|pouch/i;

const toRemove = [];
const kept = [];
for (const p of products) {
  const t = p.title.toLowerCase();
  const isSneaker = sneakerBrands.test(t) && /\bsize\s*\d/i.test(t);
  const isCare = careKeywords.test(t);
  if (isSneaker && !isCare) {
    toRemove.push(p);
    // Delete local images
    for (const img of p.images) {
      if (img.url.startsWith("/products/")) {
        const fp = path.join(process.cwd(), "public", img.url);
        if (fs.existsSync(fp)) {
          fs.unlinkSync(fp);
        }
      }
    }
  } else {
    kept.push(p);
  }
}

console.log("Removing", toRemove.length, "sneaker products:");
toRemove.forEach(p => console.log("  " + p.slug + " | " + p.title + " | " + p.category));

// Rebalance: check distribution
const cc = {};
kept.forEach(p => cc[p.category] = (cc[p.category] || 0) + 1);
console.log("\nAfter removal:", kept.length);
console.log("Distribution:", JSON.stringify(cc));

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
