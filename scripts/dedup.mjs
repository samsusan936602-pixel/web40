import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");

// Parse the products array
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
if (!match) {
  console.log("ERROR: Could not parse products array");
  process.exit(1);
}
const products = JSON.parse(match[1]);

console.log(`Starting with ${products.length} products`);

// 1. Find products with demo/preview text
const demoProducts = products.filter(p => /demo|preview|test product|lorem ipsum/i.test(p.title) || /demo|preview|test product|lorem ipsum/i.test(p.description));
console.log("\nDemo/preview products:");
demoProducts.forEach(p => console.log(`  ${p.slug}: "${p.title}" - "${p.description.substring(0, 100)}"`));

// 2. Remove gift cards and products with only 1 image
const toRemove = new Set();
for (const p of products) {
  if (p.images.length < 2) {
    console.log(`\nRemoving (< 2 images): ${p.slug}`);
    toRemove.add(p.slug);
  }
  if (/gift.card|gift card/i.test(p.title)) {
    console.log(`Removing (gift card): ${p.slug}`);
    toRemove.add(p.slug);
  }
  if (p.title === p.title.toUpperCase() && p.title.length > 50) {
    // Check for used sneakers being sold (not care products)
    if (/used|pre.?owned|worn/i.test(p.title)) {
      console.log(`Removing (used sneakers, not care product): ${p.slug}`);
      toRemove.add(p.slug);
    }
  }
}

// 3. Find duplicate image URLs and remove the duplicate products (keep the one with more images)
const imageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imageMap[img.url]) imageMap[img.url] = [];
    imageMap[img.url].push(p.slug);
  }
}

const dupes = Object.entries(imageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`\nFound ${dupes.length} duplicate image URLs`);

// Group duplicate products
const dupePairs = {};
for (const [, slugs] of dupes) {
  for (let i = 0; i < slugs.length; i++) {
    for (let j = i + 1; j < slugs.length; j++) {
      const key = [slugs[i], slugs[j]].sort().join("||");
      if (!dupePairs[key]) dupePairs[key] = 0;
      dupePairs[key]++;
    }
  }
}

// For each pair with significant overlap, remove the product with fewer images
const sortedPairs = Object.entries(dupePairs).sort((a, b) => b[1] - a[1]);
console.log("\nDuplicate product pairs (by shared images):");
for (const [pair, count] of sortedPairs) {
  const [slugA, slugB] = pair.split("||");
  const prodA = products.find(p => p.slug === slugA);
  const prodB = products.find(p => p.slug === slugB);
  if (!prodA || !prodB) continue;
  console.log(`  ${slugA} (${prodA.images.length} imgs) vs ${slugB} (${prodB.images.length} imgs): ${count} shared`);

  // Remove the one with fewer unique images, unless already marked for removal
  if (count >= 2) {
    const toRemoveSlug = prodA.images.length <= prodB.images.length ? slugA : slugB;
    if (!toRemove.has(toRemoveSlug)) {
      console.log(`    -> Removing: ${toRemoveSlug}`);
      toRemove.add(toRemoveSlug);
    }
  }
}

// Filter out removed products
let filtered = products.filter(p => !toRemove.has(p.slug));
console.log(`\nAfter removing duplicates and gift cards: ${filtered.length} products`);

// 4. Rebalance categories after removal
const catCounts = {};
for (const p of filtered) {
  catCounts[p.category] = (catCounts[p.category] || 0) + 1;
}
console.log("Category distribution after removal:");
for (const [cat, count] of Object.entries(catCounts)) {
  console.log(`  ${cat}: ${count}`);
}

// If any category dropped below 10, we need to note it
const lowCats = Object.entries(catCounts).filter(([, count]) => count < 10);
if (lowCats.length > 0) {
  console.log("\nWARNING: Categories with < 10 products:");
  for (const [cat, count] of lowCats) {
    console.log(`  ${cat}: ${count}`);
  }
}

// 5. Verify no more duplicate images
const newImageMap = {};
for (const p of filtered) {
  for (const img of p.images) {
    if (!newImageMap[img.url]) newImageMap[img.url] = [];
    newImageMap[img.url].push(p.slug);
  }
}
const newDupes = Object.entries(newImageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`\nRemaining duplicate images: ${newDupes.length}`);
if (newDupes.length > 0) {
  for (const [url, slugs] of newDupes) {
    console.log(`  ${slugs.join(", ")}: ${url.substring(0, 80)}...`);
  }
}

// 6. Generate updated TS file
const header = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(filtered, null, 2)};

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
console.log(`\nWrote ${filtered.length} products to ${filePath}`);
