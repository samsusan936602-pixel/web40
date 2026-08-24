import fs from "fs";
import path from "path";

// Read products.ts and extract data
const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");

// Parse the products array from the TS file - capture only the JSON array
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
if (!match) {
  console.log("ERROR: Could not parse products array");
  process.exit(1);
}
const products = JSON.parse(match[1]);

console.log("=== PRODUCT AUDIT ===\n");
console.log(`Total products: ${products.length}`);

// Category distribution
const catCounts = {};
for (const p of products) {
  catCounts[p.category] = (catCounts[p.category] || 0) + 1;
}
console.log("\nCategory distribution:");
for (const [cat, count] of Object.entries(catCounts)) {
  console.log(`  ${cat}: ${count}`);
}

// Check for duplicate image URLs across ALL products
const imageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imageMap[img.url]) imageMap[img.url] = [];
    imageMap[img.url].push(p.slug);
  }
}

const dupes = Object.entries(imageMap).filter(([, slugs]) => slugs.length > 1);
console.log(`\n=== IMAGE AUDIT ===`);
console.log(`Total unique image URLs: ${Object.keys(imageMap).length}`);
console.log(`Total image references: ${Object.values(imageMap).reduce((s, a) => s + a.length, 0)}`);
console.log(`Duplicate image URLs (same URL across products): ${dupes.length}`);

if (dupes.length > 0) {
  console.log("\nDUPLICATE IMAGES:");
  for (const [url, slugs] of dupes.slice(0, 30)) {
    console.log(`  ${slugs.length}x: ${url.substring(0, 80)}...`);
    console.log(`    Used by: ${slugs.join(", ")}`);
  }
}

// Check image count per product
const imgCounts = products.map(p => ({ slug: p.slug, title: p.title, count: p.images.length, category: p.category }));
const lowImg = imgCounts.filter(p => p.count < 2);
console.log(`\nProducts with < 2 images: ${lowImg.length}`);
if (lowImg.length > 0) {
  for (const p of lowImg) {
    console.log(`  ${p.slug}: ${p.count} images`);
  }
}

console.log(`\nImage stats:`);
console.log(`  Min: ${Math.min(...imgCounts.map(p => p.count))}`);
console.log(`  Max: ${Math.max(...imgCounts.map(p => p.count))}`);
console.log(`  Avg: ${(imgCounts.reduce((s, p) => s + p.count, 0) / imgCounts.length).toFixed(1)}`);

// Check for cross-product image contamination (images from one product appearing on another)
console.log(`\n=== CROSS-PRODUCT IMAGE CHECK ===`);
// Group images by their Shopify path pattern to detect if products from different stores share images
const storeImagePattern = {};
for (const p of products) {
  for (const img of p.images) {
    // Extract store identifier from URL
    const storeMatch = img.url.match(/\/files\/(\d+)\/(\d+)\/files\//);
    const storeId = storeMatch ? storeMatch[2] : "unknown";
    if (!storeImagePattern[p.slug]) storeImagePattern[p.slug] = new Set();
    storeImagePattern[p.slug].add(storeId);
  }
}

// Check products with images from multiple stores (suspicious)
const multiStore = Object.entries(storeImagePattern).filter(([, stores]) => stores.size > 1);
console.log(`Products with images from multiple Shopify stores: ${multiStore.length}`);
if (multiStore.length > 0) {
  for (const [slug, stores] of multiStore) {
    console.log(`  ${slug}: stores ${[...stores].join(", ")}`);
  }
}

// Check description quality
console.log(`\n=== DESCRIPTION AUDIT ===`);
const shortDesc = products.filter(p => p.description.length < 50);
const truncDesc = products.filter(p => p.description.endsWith("...") || p.description.endsWith("…"));
console.log(`Products with very short descriptions (<50 chars): ${shortDesc.length}`);
console.log(`Products with potentially truncated descriptions: ${truncDesc.length}`);
if (shortDesc.length > 0) {
  for (const p of shortDesc) {
    console.log(`  ${p.slug}: "${p.description.substring(0, 80)}"`);
  }
}

// Check for "30-day" in descriptions
const day30 = products.filter(p => /30.?day/i.test(p.description) || /30.?day/i.test(p.title));
console.log(`\nProducts mentioning "30-day": ${day30.length}`);

// Check for $3.99-$6.99 product
const lowPrice = products.filter(p => p.price >= 3.99 && p.price <= 6.99);
console.log(`\nProducts in $3.99-$6.99 range: ${lowPrice.length}`);
for (const p of lowPrice) {
  console.log(`  ${p.title}: $${p.price}`);
}

// Check variant counts
const lowVariants = products.filter(p => p.variants.length < 3);
console.log(`\nProducts with < 3 variants: ${lowVariants.length}`);
for (const p of lowVariants) {
  console.log(`  ${p.slug}: ${p.variants.length} variants`);
}

// Check that some variants are unavailable
const noUnavailable = products.filter(p => p.variants.every(v => v.available));
console.log(`Products where ALL variants are available: ${noUnavailable.length}`);

// Check for standalone placeholder text. Word boundaries prevent words like "Revive"
// from being treated as the unrelated placeholder term "preview".
const placeholderPattern = /\b(demo|preview|test product|lorem ipsum)\b/i;
const demoText = products.filter(p => placeholderPattern.test(p.title) || placeholderPattern.test(p.description));
console.log(`\nProducts with demo/preview text: ${demoText.length}`);

console.log("\n=== AUDIT COMPLETE ===");
