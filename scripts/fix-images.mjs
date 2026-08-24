import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

console.log(`Products before fix: ${products.length}`);

// Remaining duplicate URLs to remove from specific products
const dupesToRemove = [
  {
    url: "https://cdn.shopify.com/s/files/1/0552/1029/files/RESHOEVN8R-SIGNATURE-KIT-RESULTS-001.jpg?v=1775746666",
    removeFrom: "reshoevn8r-executive-shoe-cleaning-system-uk"
  },
  {
    url: "https://cdn.shopify.com/s/files/1/0552/1029/files/Costco-Repel.jpg?v=1775746666",
    removeFrom: "reshoevn8r-premium-shoe-care-kit"
  },
  {
    url: "https://cdn.shopify.com/s/files/1/0552/1029/files/SUEDE-REVIVE-CONTENT-002.jpg?v=1778985988",
    removeFrom: "reshoevn8r-mink-oil-kit"
  },
  {
    url: "https://cdn.shopify.com/s/files/1/0552/1029/files/SUEDE-REVIVE-CONTENT-003.jpg?v=1778985988",
    removeFrom: "reshoevn8r-horsehair-brush"
  }
];

let fixCount = 0;
for (const dupe of dupesToRemove) {
  const product = products.find(p => p.slug === dupe.removeFrom);
  if (product) {
    const before = product.images.length;
    product.images = product.images.filter(img => img.url !== dupe.url);
    const after = product.images.length;
    if (before !== after) {
      fixCount++;
      console.log(`Removed 1 image from ${dupe.removeFrom} (${before} -> ${after})`);
    }
  }
}
console.log(`Fixed ${fixCount} duplicate images`);

// Verify no more duplicates
const imageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imageMap[img.url]) imageMap[img.url] = [];
    imageMap[img.url].push(p.slug);
  }
}
const remainingDupes = Object.entries(imageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`\nRemaining duplicate images: ${remainingDupes.length}`);
if (remainingDupes.length > 0) {
  for (const [url, slugs] of remainingDupes) {
    console.log(`  ${slugs.join(", ")}: ${url.substring(0, 80)}`);
  }
}

// Verify all products have >= 2 images
const lowImg = products.filter(p => p.images.length < 2);
console.log(`\nProducts with < 2 images: ${lowImg.length}`);
for (const p of lowImg) {
  console.log(`  ${p.slug}: ${p.images.length} images`);
}

// Category distribution
const catCounts = {};
for (const p of products) {
  catCounts[p.category] = (catCounts[p.category] || 0) + 1;
}
console.log("\nCategory distribution:");
for (const [cat, count] of Object.entries(catCounts)) {
  console.log(`  ${cat}: ${count}`);
}
console.log(`Total: ${products.length}`);

// Write back
const header = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(products, null, 2)};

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
console.log(`\nWrote ${products.length} products to ${filePath}`);
