import fs from "fs";
import path from "path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "products");
const files = fs.readdirSync(dir).filter(f =>
  /\.(jpg|jpeg|png|webp|gif)$/i.test(f)
);

console.log(`Optimizing ${files.length} images...`);

let totalBefore = 0;
let totalAfter = 0;
let optimized = 0;
let skipped = 0;

for (const file of files) {
  const fp = path.join(dir, file);
  const before = fs.statSync(fp).size;
  totalBefore += before;

  const ext = path.extname(file).toLowerCase();
  const name = path.basename(file, ext);

  try {
    let image = sharp(fp);
    const metadata = await image.metadata();
    const width = metadata.width || 1024;

    // Resize if wider than 1024px
    if (width > 1024) {
      image = image.resize(1024, null, { withoutEnlargement: true });
    }

    // Convert to WebP for better compression, keep original format if already small
    if (before > 200 * 1024) {
      const outPath = path.join(dir, name + ".webp");
      await image.webp({ quality: 82 }).toFile(outPath);

      const after = fs.statSync(outPath).size;
      totalAfter += after;

      // Only delete original if webp is smaller
      if (after < before) {
        fs.unlinkSync(fp);
        optimized++;
        console.log(`  ${file} -> ${name}.webp  ${(before/1024).toFixed(0)}KB -> ${(after/1024).toFixed(0)}KB`);
      } else {
        fs.unlinkSync(outPath);
        totalAfter -= after;
        totalAfter += before;
        skipped++;
      }
    } else {
      totalAfter += before;
      skipped++;
    }
  } catch (e) {
    console.log(`  ERROR: ${file} - ${e.message}`);
    totalAfter += before;
    skipped++;
  }
}

console.log(`\nDone. Optimized: ${optimized}, Skipped: ${skipped}`);
console.log(`Total size: ${(totalBefore/1024/1024).toFixed(1)}MB -> ${(totalAfter/1024/1024).toFixed(1)}MB`);
console.log(`Saved: ${((totalBefore-totalAfter)/1024/1024).toFixed(1)}MB (${(((totalBefore-totalAfter)/totalBefore)*100).toFixed(0)}%)`);

// Now update products.ts to reference .webp for converted files
const productsPath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(productsPath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

let updated = 0;
for (const p of products) {
  for (const img of p.images) {
    if (img.url.startsWith("/products/")) {
      const oldFile = img.url.replace("/products/", "");
      const oldPath = path.join(dir, oldFile);
      // Check if original file is gone but .webp version exists
      if (!fs.existsSync(oldPath)) {
        const name = path.basename(oldFile, path.extname(oldFile));
        const webpPath = path.join(dir, name + ".webp");
        if (fs.existsSync(webpPath)) {
          img.url = `/products/${name}.webp`;
          updated++;
        }
      }
    }
  }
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

fs.writeFileSync(productsPath, header);
console.log(`\nUpdated ${updated} image paths to .webp in products.ts`);
