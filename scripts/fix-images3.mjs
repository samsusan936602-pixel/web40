import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Build image -> [slugs] map
const imageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imageMap[img.url]) imageMap[img.url] = [];
    imageMap[img.url].push(p.slug);
  }
}

// Find all duplicate URLs
const dupes = Object.entries(imageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`Found ${dupes.length} duplicate URLs`);

for (const [url, slugs] of dupes) {
  console.log(`\nURL: ${url}`);
  console.log(`  Used by: ${slugs.join(", ")}`);
  
  // Find the product with the most images, remove from that one
  const prods = slugs.map(s => products.find(p => p.slug === s)).filter(Boolean);
  prods.sort((a, b) => b.images.length - a.images.length);
  
  const target = prods[0]; // product with most images
  const before = target.images.length;
  target.images = target.images.filter(img => img.url !== url);
  const after = target.images.length;
  console.log(`  Removed from ${target.slug} (${before} -> ${after})`);
}

// Verify
const newImageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!newImageMap[img.url]) newImageMap[img.url] = [];
    newImageMap[img.url].push(p.slug);
  }
}
const remaining = Object.entries(newImageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`\nRemaining duplicates: ${remaining.length}`);

const lowImg = products.filter(p => p.images.length < 2);
console.log(`Products with < 2 images: ${lowImg.length}`);
for (const p of lowImg) {
  console.log(`  ${p.slug}: ${p.images.length}`);
}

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
console.log(`\nDone. ${products.length} products written.`);
