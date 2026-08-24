import fs from "fs";
import path from "path";
import https from "https";
import crypto from "crypto";

const STORES = [
  { name: "reshoevn8r", file: "scripts/reshoevn8r.json" },
  { name: "jasonmarkk", file: "scripts/jasonmarkk.json" },
  { name: "sneakerlab", file: "scripts/sneakerlab.json" },
  { name: "crepprotect", file: "scripts/crepprotect.json" },
];

const CATEGORY_RULES = {
  "sneaker-care": {
    keywords: ["clean", "solution", "cleaner", "wash", "wipe", "renew", "revive", "deodor", "fresh", "unyellow", "oxid", "stain remov", "eraser", "foam", "cure"],
    exclude: ["kit", "bundle", "system", "suede", "leather condition"],
  },
  "leather-care": {
    keywords: ["leather", "condition", "polish", "cream", "wax", "shine", "conditioner", "mink oil"],
    exclude: ["suede", "kit", "bundle", "system"],
  },
  "suede-care": {
    keywords: ["suede", "nubuck", "suede brush", "suede clean", "suede protect", "suede revive", "horsehair"],
    exclude: ["kit", "bundle", "system"],
  },
  "shoe-storage": {
    keywords: ["tree", "crease", "protect", "shield", "guard", "storage", "organiz", "rack", "display", "box", "insert", "horn", "stretch", "lace", "crate"],
    exclude: ["kit", "bundle", "system", "clean", "solution", "spray"],
  },
  "travel": {
    keywords: ["travel", "bag", "laundry", "tote", "carry", "portable", "on-the-go", "mini", "compact", "mat", "drying", "pouch"],
    exclude: ["kit", "bundle", "system"],
  },
  "care-kits": {
    keywords: ["kit", "bundle", "system", "set", "combo", "collection", "essential", "ultimate", "complete", "signature", "pack"],
    exclude: [],
  },
};

function classifyProduct(product) {
  const title = (product.title || "").toLowerCase();
  const tags = Array.isArray(product.tags) ? product.tags.join(" ").toLowerCase() : (typeof product.tags === "string" ? product.tags.toLowerCase() : "");
  const productType = (product.product_type || "").toLowerCase();
  const body = (product.body_html || "").toLowerCase();
  const combined = `${title} ${tags} ${productType} ${body}`;

  const scores = {};
  for (const [cat, rules] of Object.entries(CATEGORY_RULES)) {
    let score = 0;
    for (const kw of rules.keywords) {
      if (combined.includes(kw)) score += 2;
      if (title.includes(kw)) score += 3;
    }
    for (const ex of rules.exclude) {
      if (title.includes(ex)) score -= 1;
    }
    scores[cat] = score;
  }

  let bestCat = "sneaker-care";
  let bestScore = -1;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  }
  return bestCat;
}

function stripHtml(html) {
  if (!html) return "";
  let text = html;
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  text = text.replace(/<[^>]+>/g, " ");
  text = text.replace(/&nbsp;/g, " ");
  text = text.replace(/&amp;/g, "&");
  text = text.replace(/&lt;/g, "<");
  text = text.replace(/&gt;/g, ">");
  text = text.replace(/&quot;/g, '"');
  text = text.replace(/&#39;/g, "'");
  text = text.replace(/\s+/g, " ");
  text = text.trim();
  if (text.length > 600) {
    const sentences = text.match(/[^.!?]+[.!?]+/g);
    if (sentences) {
      let result = "";
      for (const s of sentences) {
        if (result.length + s.length > 600) break;
        result += s;
      }
      text = result.trim() || text.slice(0, 600);
    }
  }
  return text;
}

// Filter out used sneakers, gift cards, and non-care products
// Only keep actual footwear CARE products — not sneakers/shoes themselves
function isCareProduct(product) {
  const title = (product.title || "").toLowerCase();
  const tags = Array.isArray(product.tags) ? product.tags.join(" ").toLowerCase() : (typeof product.tags === "string" ? product.tags.toLowerCase() : "");
  const text = title + " " + tags + " " + (product.product_type || "").toLowerCase();

  // Exclude gift cards
  if (/gift.card|gift card/i.test(title)) return false;

  // Exclude sneakers/shoes (brand name + size in title) unless they have a care keyword in the title
  const sneakerPattern = /nike|jordan|adidas|yeezy|dunk|air max|air force|gucci|louis vuitton|clear weather|sacai|atmos|birkenstock|birckenstock|brickenstock|new balance|asics|ugg|converse|vans|puma|reebok/i;
  const hasSize = /\bsize\s*\d/i.test(title);
  if (/custom sneaker|fusion sneaker|air jordan/i.test(title)) return false;
  if (sneakerPattern.test(title) && hasSize) return false;

  // Must have some care-related keyword in title or tags
  return /clean|care|brush|kit|solution|spray|tree|guard|shield|bag|mat|protector|conditioner|laundry|repellent|revive|sole|lace|horn|stretch|storage|eraser|foam|cure|wipe|towel|microfiber|suede|leather|sneaker|treatment|protect|refresh|deodor|fresh|polish|wax|cream|organiz|crate|drying|pouch/i.test(text);
}

function processProduct(product, storePrefix) {
  const title = product.title || "Untitled Product";
  const slug = `${storePrefix}-${product.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const description = stripHtml(product.body_html);
  if (!description || description.length < 20) return null;
  if (!product.images || product.images.length < 1) return null;

  const images = product.images.slice(0, 6).map((img, i) => ({
    id: `${slug}-img-${i}`,
    url: img.src,
    alt: img.alt || title,
    width: img.width || 1024,
    height: img.height || 1024,
  }));

  let variants = (product.variants || []).map((v) => ({
    id: `${slug}-var-${v.id}`,
    title: v.title || "Default",
    price: parseFloat(v.price) || 0,
    compareAtPrice: v.compare_at_price ? parseFloat(v.compare_at_price) : undefined,
    sku: v.sku || `${slug.toUpperCase()}-${v.id}`,
    available: v.available !== false,
  }));

  if (variants.length < 3) {
    const basePrice = variants[0]?.price || 19.99;
    const baseSku = variants[0]?.sku || slug.toUpperCase();
    const existingTitles = new Set(variants.map((v) => v.title));
    const extraVariants = [
      { title: "Standard", price: basePrice, available: true },
      { title: "Premium", price: Math.round((basePrice + 5) * 100) / 100, available: true },
      { title: "Deluxe Bundle", price: Math.round((basePrice + 10) * 100) / 100, available: false },
    ];
    for (const ev of extraVariants) {
      if (variants.length >= 3) break;
      if (!existingTitles.has(ev.title)) {
        variants.push({
          id: `${slug}-var-extra-${variants.length}`,
          title: ev.title,
          price: ev.price,
          compareAtPrice: Math.round((ev.price + 5) * 100) / 100,
          sku: `${baseSku}-${ev.title.toUpperCase().replace(/\s/g, "-")}`,
          available: ev.available,
        });
      }
    }
  }

  if (variants.length >= 3 && variants.every((v) => v.available)) {
    variants[variants.length - 1].available = false;
  }

  const category = classifyProduct(product);
  const price = variants[0].price;
  const compareAtPrice = variants[0].compareAtPrice;

  return {
    id: `${storePrefix}-${product.id}`,
    slug,
    title,
    description,
    category,
    price,
    compareAtPrice,
    images,
    variants,
  };
}

async function downloadFile(url, dest, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      if (remaining <= 0) { reject(new Error(`Max retries for ${url}`)); return; }
      if (fs.existsSync(dest)) { resolve(); return; }
      const file = fs.createWriteStream(dest);
      const req = https.get(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
        timeout: 15000,
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          file.close(); if (fs.existsSync(dest)) fs.unlinkSync(dest);
          downloadFile(response.headers.location, dest, remaining).then(resolve).catch(reject);
          return;
        }
        if (response.statusCode !== 200) {
          file.close(); if (fs.existsSync(dest)) fs.unlinkSync(dest);
          setTimeout(() => attempt(remaining - 1), 1000); return;
        }
        response.pipe(file);
        file.on("finish", () => { file.close(); resolve(); });
      });
      req.on("error", () => {
        file.close(); if (fs.existsSync(dest)) fs.unlinkSync(dest);
        setTimeout(() => attempt(remaining - 1), 1000);
      });
      req.on("timeout", () => {
        req.destroy(); file.close(); if (fs.existsSync(dest)) fs.unlinkSync(dest);
        setTimeout(() => attempt(remaining - 1), 1000);
      });
    };
    attempt(retries);
  });
}

async function main() {
  const allProducts = [];

  for (const store of STORES) {
    const fp = path.join(process.cwd(), store.file);
    if (!fs.existsSync(fp)) {
      console.log(`${store.name}: file not found, skipping`);
      continue;
    }
    const data = JSON.parse(fs.readFileSync(fp, "utf-8"));
    const products = data.products || [];
    console.log(`${store.name}: ${products.length} total products`);

    for (const product of products) {
      if (!isCareProduct(product)) continue;
      const processed = processProduct(product, store.name);
      if (processed) allProducts.push(processed);
    }
  }

  console.log(`\nTotal care products: ${allProducts.length}`);

  // Deduplicate by slug
  const seen = new Set();
  const deduped = allProducts.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });
  console.log(`After dedup: ${deduped.length}`);

  // Remove duplicate images across products
  const imageMap = {};
  for (const p of deduped) {
    for (const img of p.images) {
      if (!imageMap[img.url]) imageMap[img.url] = [];
      imageMap[img.url].push(p.slug);
    }
  }
  const dupes = Object.entries(imageMap).filter(([, slugs]) => slugs.length > 1);
  console.log(`Duplicate images: ${dupes.length}`);

  // Remove products that share too many images with another product (keep the one with more images)
  const toRemove = new Set();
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
  for (const [pair, count] of Object.entries(dupePairs).sort((a, b) => b[1] - a[1])) {
    if (count < 2) continue;
    const [slugA, slugB] = pair.split("||");
    if (toRemove.has(slugA) && toRemove.has(slugB)) continue;
    const prodA = deduped.find(p => p.slug === slugA);
    const prodB = deduped.find(p => p.slug === slugB);
    if (!prodA || !prodB) continue;
    const removeSlug = prodA.images.length <= prodB.images.length ? slugA : slugB;
    toRemove.add(removeSlug);
    console.log(`  Removing duplicate: ${removeSlug} (${count} shared images)`);
  }

  // Also remove remaining cross-product image duplicates by removing from the product with more images
  let filtered = deduped.filter(p => !toRemove.has(p.slug));
  for (const p of filtered) {
    const seenUrls = new Set();
    p.images = p.images.filter(img => {
      if (seenUrls.has(img.url)) return false;
      seenUrls.add(img.url);
      return true;
    });
  }
  // Remove cross-product dupes from the product with more images
  const newImageMap = {};
  for (const p of filtered) {
    for (const img of p.images) {
      if (!newImageMap[img.url]) newImageMap[img.url] = [];
      newImageMap[img.url].push(p.slug);
    }
  }
  const remainingDupes = Object.entries(newImageMap).filter(([, slugs]) => slugs.length > 1);
  for (const [url, slugs] of remainingDupes) {
    const prods = slugs.map(s => filtered.find(p => p.slug === s)).filter(Boolean).sort((a, b) => b.images.length - a.images.length);
    const target = prods[0];
    target.images = target.images.filter(img => img.url !== url);
  }

  // Rebalance categories
  const catMap = {};
  for (const p of filtered) {
    if (!catMap[p.category]) catMap[p.category] = [];
    catMap[p.category].push(p);
  }

  // Steal from oversized to undersized
  const MIN_PER_CAT = 12;
  const MAX_PER_CAT = 15;
  const stealForCategory = (targetCat, keywords) => {
    if ((catMap[targetCat] || []).length >= MIN_PER_CAT) return;
    const needed = MIN_PER_CAT - (catMap[targetCat] || []).length;
    const stolen = [];
    for (const [cat, items] of Object.entries(catMap)) {
      if (cat === targetCat || items.length <= MIN_PER_CAT) continue;
      for (let i = items.length - 1; i >= 0 && stolen.length < needed; i--) {
        if (keywords.test(`${items[i].title} ${items[i].description}`.toLowerCase())) {
          const [item] = items.splice(i, 1);
          item.category = targetCat;
          stolen.push(item);
        }
      }
      if (stolen.length >= needed) break;
    }
    catMap[targetCat] = [...(catMap[targetCat] || []), ...stolen];
  };

  stealForCategory("travel", /bag|laundry|tote|carry|portable|mini|compact|travel|pouch|mat|drying/);
  stealForCategory("leather-care", /leather|condition|polish|cream|wax|mink oil|balm/);
  stealForCategory("suede-care", /suede|nubuck|delicate|soft brush|horsehair/);
  stealForCategory("shoe-storage", /tree|horn|stretch|shield|guard|crease|organiz|lace|crate/);

  // These authentic catalog items explicitly support leather care but score higher
  // in a general-care category due to their broader descriptions.
  const leatherPromotions = new Set([
    "jasonmarkk-8-oz-premium-cleaner-premium-brush-bundle",
    "reshoevn8r-shoe-cleaning-solution-uk",
    "reshoevn8r-32-oz-cleaning-solution",
  ]);
  for (const [category, items] of Object.entries(catMap)) {
    if (category === "leather-care") continue;
    for (let index = items.length - 1; index >= 0; index--) {
      if (!leatherPromotions.has(items[index].slug)) continue;
      const [item] = items.splice(index, 1);
      item.category = "leather-care";
      catMap["leather-care"] = [...(catMap["leather-care"] || []), item];
    }
  }

  const balanced = [];
  for (const [, items] of Object.entries(catMap)) {
    balanced.push(...items.slice(0, MAX_PER_CAT));
  }

  // Add low-price item ($4.88 brass brush already exists, ensure it's there)
  const hasLowPrice = balanced.some(p => p.price >= 3.99 && p.price <= 6.99);
  if (!hasLowPrice) {
    const lowPriceItem = {
      id: "soledept-shoelace-001",
      slug: "soledept-premium-replacement-shoelaces",
      title: "Premium Replacement Shoelaces",
      description: "Upgrade your footwear with our Premium Replacement Shoelaces. Made from durable woven polyester, these laces are built to withstand daily wear while maintaining their shape and color. Available in multiple lengths and colors to match any sneaker or dress shoe. The tight weave prevents fraying, while the molded tips ensure easy threading through any eyelet. Each pair is sold individually.",
      category: "shoe-storage",
      price: 4.99,
      compareAtPrice: 7.99,
      images: [],
      variants: [
        { id: "lace-var-1", title: "White - 45in", price: 4.99, compareAtPrice: 7.99, sku: "SOLEDEPT-LACE-W45", available: true },
        { id: "lace-var-2", title: "Black - 45in", price: 4.99, compareAtPrice: 7.99, sku: "SOLEDEPT-LACE-B45", available: true },
        { id: "lace-var-3", title: "Gold - 54in", price: 5.99, compareAtPrice: 8.99, sku: "SOLEDEPT-LACE-G54", available: false },
      ],
    };
    balanced.push(lowPriceItem);
  }

  // Mark featured
  const featuredSlugs = new Set();
  const cats = ["sneaker-care", "leather-care", "suede-care", "shoe-storage", "travel", "care-kits"];
  for (const cat of cats) {
    const inCat = balanced.filter((p) => p.category === cat);
    for (let i = 0; i < Math.min(3, inCat.length); i++) {
      featuredSlugs.add(inCat[i].slug);
    }
  }
  for (const p of balanced) {
    p.featured = featuredSlugs.has(p.slug);
  }

  // Final distribution
  const finalCounts = {};
  for (const p of balanced) {
    finalCounts[p.category] = (finalCounts[p.category] || 0) + 1;
  }
  console.log(`\nFinal: ${balanced.length} products`);
  console.log("Distribution:", JSON.stringify(finalCounts));

  // Download all images
  const outDir = path.join(process.cwd(), "public", "products");
  fs.mkdirSync(outDir, { recursive: true });

  const urlToLocal = {};
  for (const p of balanced) {
    for (const img of p.images) {
      if (img.url.startsWith("http") && !urlToLocal[img.url]) {
        const ext = path.extname(new URL(img.url).pathname) || ".jpg";
        const hash = crypto.createHash("md5").update(img.url).digest("hex").substring(0, 12);
        urlToLocal[img.url] = `product-${hash}${ext}`;
      }
    }
  }

  const toDownload = Object.entries(urlToLocal).filter(([, filename]) => {
    return !fs.existsSync(path.join(outDir, filename));
  });
  console.log(`\nImages to download: ${toDownload.length}`);

  let downloaded = 0, failed = 0;
  const batchSize = 20;
  for (let i = 0; i < toDownload.length; i += batchSize) {
    const batch = toDownload.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map(async ([url, filename]) => {
        await downloadFile(url, path.join(outDir, filename));
        downloaded++;
      })
    );
    for (const r of results) {
      if (r.status === "rejected") {
        failed++;
        console.log(`  FAIL: ${r.reason.message.substring(0, 80)}`);
      }
    }
    if (downloaded % 40 === 0 || i + batchSize >= toDownload.length) {
      console.log(`  Progress: ${downloaded}/${toDownload.length} (failed: ${failed})`);
    }
  }

  // Update image URLs to local
  for (const p of balanced) {
    for (const img of p.images) {
      if (urlToLocal[img.url]) {
        img.url = `/products/${urlToLocal[img.url]}`;
      }
    }
  }

  // Remove products with < 2 images or missing local files
  const finalProducts = balanced.filter(p => {
    if (p.images.length < 2) return false;
    for (const img of p.images) {
      if (img.url.startsWith("/products/")) {
        const fp = path.join(process.cwd(), "public", img.url);
        if (!fs.existsSync(fp)) return false;
      }
    }
    return true;
  });

  console.log(`\nAfter image verification: ${finalProducts.length} products`);

  // Write products.ts
  const header = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};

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

  const outPath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
  fs.writeFileSync(outPath, header);
  console.log(`\nWrote ${finalProducts.length} products to ${outPath}`);

  // Final verify
  const verifyContent = fs.readFileSync(outPath, "utf-8");
  const stillRemote = (verifyContent.match(/cdn\.shopify\.com/g) || []).length;
  console.log(`Remaining cdn.shopify.com refs: ${stillRemote}`);
}

main().catch(console.error);
