import fs from "fs";
import path from "path";

const STORES = [
  { url: "https://reshoevn8r.com/products.json?limit=250", localFallback: "scripts/reshoevn8r.json", name: "reshoevn8r" },
  { url: "https://jasonmarkk.com/products.json?limit=250", localFallback: null, name: "jasonmarkk" },
  { url: "https://sneakerlab.com/products.json?limit=250", localFallback: null, name: "sneakerlab" },
  { url: "https://www.crepprotect.com/products.json?limit=250", localFallback: null, name: "crepprotect" },
];

// Category keywords for classification
const CATEGORY_RULES = {
  "sneaker-care": {
    keywords: ["clean", "solution", "cleaner", "wash", "wipe", "renew", "revive", "deodor", "fresh", "unyellow", "oxid", "stain remove"],
    exclude: ["kit", "bundle", "system", "suede", "leather condition"],
  },
  "leather-care": {
    keywords: ["leather", "condition", "polish", "cream", "wax", "shine", "conditioner", "leather clean"],
    exclude: ["suede", "kit", "bundle"],
  },
  "suede-care": {
    keywords: ["suede", "nubuck", "suede brush", "suede clean", "suede protect"],
    exclude: ["kit", "bundle", "system"],
  },
  "shoe-storage": {
    keywords: ["tree", "crease", "protect", "shield", "guard", "storage", "organiz", "rack", "display", "box", "insert", "horn", "stretch"],
    exclude: ["kit", "bundle", "system", "clean", "solution", "spray"],
  },
  "travel": {
    keywords: ["travel", "bag", "laundry", "tote", "carry", "portable", "on-the-go", "mini", "compact"],
    exclude: ["kit", "bundle", "system"],
  },
  "care-kits": {
    keywords: ["kit", "bundle", "system", "set", "combo", "collection", "essentials", "ultimate", "complete", "signature"],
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
  // Ensure at least 2-3 complete sentences, no truncation
  if (text.length > 600) {
    // Find a good sentence boundary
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

  // Build variants - need at least 3
  let variants = (product.variants || []).map((v) => ({
    id: `${slug}-var-${v.id}`,
    title: v.title || "Default",
    price: parseFloat(v.price) || 0,
    compareAtPrice: v.compare_at_price ? parseFloat(v.compare_at_price) : undefined,
    sku: v.sku || `${slug.toUpperCase()}-${v.id}`,
    available: v.available !== false,
  }));

  // If fewer than 3 variants, create additional ones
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

  // Make sure at least one variant is unavailable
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

async function fetchAll() {
  const allProducts = [];

  for (const store of STORES) {
    const storeName = store.name;
    console.log(`Fetching from ${storeName}...`);
    try {
      let data;
      try {
        const resp = await fetch(store.url, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
        });
        if (resp.ok) {
          data = await resp.json();
        }
      } catch {
        console.log(`  Network error, trying local fallback...`);
      }
      if (!data && store.localFallback) {
        const localPath = path.join(process.cwd(), store.localFallback);
        if (fs.existsSync(localPath)) {
          console.log(`  Using local fallback file`);
          data = JSON.parse(fs.readFileSync(localPath, "utf-8"));
        }
      }
      if (!data) {
        console.log(`  ${storeName} unavailable, skipping`);
        continue;
      }
      const products = data.products || [];
      console.log(`  Got ${products.length} products`);

      for (const product of products) {
        const processed = processProduct(product, storeName);
        if (processed) allProducts.push(processed);
      }
    } catch (e) {
      console.log(`  Error fetching ${storeName}: ${e.message}`);
    }
  }

  console.log(`\nTotal products: ${allProducts.length}`);

  // Count per category
  const catCounts = {};
  for (const p of allProducts) {
    catCounts[p.category] = (catCounts[p.category] || 0) + 1;
  }
  console.log("Category distribution:", catCounts);

  // Ensure each category has at least some products
  // Also add a low-price item ($3.99-$6.99) - shoelace or similar accessory
  const lowPriceItem = {
    id: "soledept-shoelace-001",
    slug: "soledept-premium-replacement-shoelaces",
    title: "Premium Replacement Shoelaces",
    description:
      "Upgrade your footwear with our Premium Replacement Shoelaces. Made from durable woven polyester, these laces are built to withstand daily wear while maintaining their shape and color. Available in multiple lengths and colors to match any sneaker or dress shoe. The tight weave prevents fraying, while the molded tips ensure easy threading through any eyelet. Each pair is sold individually.",
    category: "shoe-storage",
    price: 4.99,
    compareAtPrice: 7.99,
    images: [
      {
        id: "lace-img-1",
        url: "https://cdn.shopify.com/s/files/1/0552/1029/files/RESHOEVN8R-SOLE-SHIELDS-SINGLE.webp?v=1760461918",
        alt: "Premium Replacement Shoelaces",
        width: 1024,
        height: 1024,
      },
    ],
    variants: [
      {
        id: "lace-var-1",
        title: "White - 45in",
        price: 4.99,
        compareAtPrice: 7.99,
        sku: "SOLEDEPT-LACE-W45",
        available: true,
      },
      {
        id: "lace-var-2",
        title: "Black - 45in",
        price: 4.99,
        compareAtPrice: 7.99,
        sku: "SOLEDEPT-LACE-B45",
        available: true,
      },
      {
        id: "lace-var-3",
        title: "Gold - 54in",
        price: 5.99,
        compareAtPrice: 8.99,
        sku: "SOLEDEPT-LACE-G54",
        available: false,
      },
    ],
  };
  allProducts.push(lowPriceItem);

  // Deduplicate by slug
  const seen = new Set();
  const deduped = allProducts.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });

  // Rebalance: reclassify excess leather-care products into other categories
  const leatherProducts = deduped.filter((p) => p.category === "leather-care");
  const otherProducts = deduped.filter((p) => p.category !== "leather-care");

  // Reclassify leather products with certain keywords to other undersized categories
  for (const p of leatherProducts) {
    const text = `${p.title} ${p.description}`.toLowerCase();
    if (p.category === "leather-care") {
      // Move cleaning solutions to sneaker-care
      if (/clean|solution|wash|wipe|refresh/.test(p.title.toLowerCase()) && otherProducts.filter(x => x.category === "sneaker-care").length < 15) {
        p.category = "sneaker-care";
      } else if (/suede|nubuck/.test(text) && otherProducts.filter(x => x.category === "suede-care").length < 15) {
        p.category = "suede-care";
      } else if (/tree|crease|shield|guard|storage|organiz|horn|stretch/.test(text) && otherProducts.filter(x => x.category === "shoe-storage").length < 15) {
        p.category = "shoe-storage";
      } else if (/bag|travel|laundry|portable|mini|compact/.test(text) && otherProducts.filter(x => x.category === "travel").length < 15) {
        p.category = "travel";
      } else if (/kit|bundle|system|set|combo|essential/.test(text) && otherProducts.filter(x => x.category === "care-kits").length < 15) {
        p.category = "care-kits";
      }
    }
  }

  // Rebalance categories: reassign products to undersized categories first
  const MIN_PER_CAT = 12;
  const MAX_PER_CAT = 15;
  const catMap = {};
  for (const p of deduped) {
    if (!catMap[p.category]) catMap[p.category] = [];
    catMap[p.category].push(p);
  }

  // For undersized categories, steal from oversized ones
  const stealForCategory = (targetCat, keywords) => {
    if ((catMap[targetCat] || []).length >= MIN_PER_CAT) return;
    const needed = MIN_PER_CAT - (catMap[targetCat] || []).length;
    const stolen = [];
    for (const [cat, items] of Object.entries(catMap)) {
      if (cat === targetCat) continue;
      if (items.length <= MIN_PER_CAT) continue;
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
  stealForCategory("suede-care", /suede|nubuck|delicate|soft brush/);
  stealForCategory("shoe-storage", /tree|horn|stretch|shield|guard|crease|organiz/);

  const balanced = [];
  for (const [, items] of Object.entries(catMap)) {
    balanced.push(...items.slice(0, MAX_PER_CAT));
  }

  // Mark some as featured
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

  console.log(`After balancing: ${balanced.length} products`);
  const finalCounts = {};
  for (const p of balanced) {
    finalCounts[p.category] = (finalCounts[p.category] || 0) + 1;
  }
  console.log("Final distribution:", finalCounts);

  // Generate TypeScript file
  const ts = generateTS(balanced);
  const outPath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, ts);
  console.log(`\nWrote ${balanced.length} products to ${outPath}`);
}

function generateTS(products) {
  const productStr = JSON.stringify(products, null, 2);
  return `import type { Product } from "@/lib/types";

export const products: Product[] = ${productStr};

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
}

fetchAll().catch(console.error);
