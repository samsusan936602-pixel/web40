import fs from "fs";
import path from "path";
import https from "https";
import crypto from "crypto";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");
const match = content.match(/export const products[^=]+=\s*(\[[\s\S]*?\])\s*;\s*\n/);
const products = JSON.parse(match[1]);

// Collect all unique image URLs that still point to cdn.shopify.com
const urlMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (img.url.includes("cdn.shopify.com") && !urlMap[img.url]) {
      const ext = path.extname(new URL(img.url).pathname) || ".jpg";
      const hash = crypto.createHash("md5").update(img.url).digest("hex").substring(0, 12);
      urlMap[img.url] = `product-${hash}${ext}`;
    }
  }
}

const toDownload = Object.entries(urlMap).filter(([, filename]) => {
  const dest = path.join(process.cwd(), "public", "products", filename);
  return !fs.existsSync(dest);
});

console.log(`Already downloaded: ${Object.keys(urlMap).length - toDownload.length}`);
console.log(`Remaining to download: ${toDownload.length}`);

const outDir = path.join(process.cwd(), "public", "products");
fs.mkdirSync(outDir, { recursive: true });

function downloadFile(url, dest, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      if (remaining <= 0) {
        reject(new Error(`Max retries for ${url}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      const req = https.get(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
        timeout: 15000,
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          file.close();
          fs.unlinkSync(dest);
          attempt(remaining);
          return;
        }
        if (response.statusCode !== 200) {
          file.close();
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          setTimeout(() => attempt(remaining - 1), 1000);
          return;
        }
        response.pipe(file);
        file.on("finish", () => { file.close(); resolve(); });
      });
      req.on("error", () => {
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        setTimeout(() => attempt(remaining - 1), 1000);
      });
      req.on("timeout", () => {
        req.destroy();
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        setTimeout(() => attempt(remaining - 1), 1000);
      });
    };
    attempt(retries);
  });
}

async function main() {
  let downloaded = 0;
  let failed = 0;
  const batchSize = 20;

  for (let i = 0; i < toDownload.length; i += batchSize) {
    const batch = toDownload.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async ([url, filename]) => {
        const dest = path.join(outDir, filename);
        await downloadFile(url, dest);
        downloaded++;
      })
    );
    for (const r of results) {
      if (r.status === "rejected") {
        failed++;
        console.log(`  FAIL: ${r.reason.message.substring(0, 80)}`);
      }
    }
    if (downloaded % 20 === 0 || i + batchSize >= toDownload.length) {
      console.log(`  Progress: ${downloaded + (Object.keys(urlMap).length - toDownload.length)}/${Object.keys(urlMap).length} (failed: ${failed})`);
    }
  }

  console.log(`\nDownloaded: ${downloaded}, Failed: ${failed}`);

  // Update products.ts with local paths
  for (const p of products) {
    for (const img of p.images) {
      if (urlMap[img.url]) {
        img.url = `/products/${urlMap[img.url]}`;
      }
    }
  }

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
  
  const remaining = (fs.readFileSync(filePath, "utf-8").match(/cdn\.shopify\.com/g) || []).length;
  console.log(`Updated products.ts. Remaining cdn.shopify.com refs: ${remaining}`);
  console.log("Done.");
}

main().catch(console.error);
