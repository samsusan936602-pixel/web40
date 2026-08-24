import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Remove the one remaining used sneaker
const toRemove = products.filter(p =>
  /used/i.test(p.title) && !/clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|sole|lace|horn|stretch|storage|crate|eraser|foam|cure|wipe|towel|microfiber|suede|leather/i.test(p.title)
);

for (const p of toRemove) {
  console.log("Removing:", p.slug, "|", p.title);
  // Delete its local images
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

// Count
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
console.log("Done.");
