import fs from "fs";
import path from "path";
import https from "https";
import crypto from "crypto";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Collect all unique image URLs
const urlMap = {}; // url -> local filename
for (const p of products) {
  for (const img of p.images) {
    if (!urlMap[img.url]) {
      // Generate a filename from URL
      const urlObj = new URL(img.url);
      const pathname = urlObj.pathname;
      const ext = path.extname(pathname) || ".jpg";
      const hash = crypto.createHash("md5").update(img.url).digest("hex").substring(0, 12);
      urlMap[img.url] = `product-${hash}${ext}`;
    }
  }
}

const totalImages = Object.keys(urlMap).length;
console.log(`Total unique images to download: ${totalImages}`);

const outDir = path.join(process.cwd(), "public", "products");
fs.mkdirSync(outDir, { recursive: true });

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    // Check if already exists
    if (fs.existsSync(dest)) {
      resolve();
      return;
    }
    const file = fs.createWriteStream(dest);
    https.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Follow redirect
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      response.pipe(file);
      file.on("finish", () => {
        file.close();
        resolve();
      });
    }).on("error", (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

async function main() {
  const entries = Object.entries(urlMap);
  let downloaded = 0;
  let failed = 0;
  const batchSize = 10;

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async ([url, filename]) => {
        const dest = path.join(outDir, filename);
        await downloadFile(url, dest);
        downloaded++;
        if (downloaded % 20 === 0) {
          console.log(`  Progress: ${downloaded}/${totalImages}`);
        }
      })
    );

    for (let j = 0; j < results.length; j++) {
      if (results[j].status === "rejected") {
        failed++;
        console.log(`  FAILED: ${batch[j][0]} - ${results[j].reason.message}`);
      }
    }
  }

  console.log(`\nDownloaded: ${downloaded}, Failed: ${failed}`);

  // Update products.ts with local paths
  for (const p of products) {
    for (const img of p.images) {
      const localFile = urlMap[img.url];
      if (localFile) {
        img.url = `/products/${localFile}`;
      }
    }
  }

  // Write updated products.ts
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
  console.log(`Updated products.ts with local image paths`);

  // Verify
  const verifyContent = fs.readFileSync(filePath, "utf-8");
  const stillRemote = (verifyContent.match(/cdn\.shopify\.com/g) || []).length;
  console.log(`Remaining cdn.shopify.com references in products.ts: ${stillRemote}`);
}

main().catch(console.error);
