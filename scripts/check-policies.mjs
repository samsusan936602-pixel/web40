import fs from "fs";
import path from "path";

// Check all policy pages exist and have content
const policies = ["shipping","returns","refund","privacy","terms","warranty","cookie","prop-65","accessibility"];
console.log("=== POLICY PAGES ===");
for (const p of policies) {
  const fp = path.join("src/app/policies", p, "page.tsx");
  const exists = fs.existsSync(fp);
  if (exists) {
    const c = fs.readFileSync(fp, "utf-8");
    const hasMeta = c.includes("export const metadata");
    console.log("  " + p + ": EXISTS meta=" + hasMeta);
  } else {
    console.log("  " + p + ": MISSING!");
  }
}

// Check footer links
const footer = fs.readFileSync("src/components/layout/Footer.tsx", "utf-8");
const config = fs.readFileSync("src/config/site.ts", "utf-8");
const footerUsesConfiguredLinks = footer.includes("footerLinks.map");
console.log("\n=== FOOTER CHECKS ===");
console.log("Do Not Sell link:", footerUsesConfiguredLinks && config.includes("privacy#do-not-sell"));
console.log("Prop 65 link:", footerUsesConfiguredLinks && config.includes("/policies/prop-65"));
console.log("Cookie Policy link:", footerUsesConfiguredLinks && config.includes("/policies/cookie"));
console.log("Accessibility link:", footerUsesConfiguredLinks && config.includes("/policies/accessibility"));
console.log("No social media:", !footer.includes("instagram") && !footer.includes("twitter") && !footer.includes("facebook") && !footer.includes("tiktok"));

// Check payment icons are SVG not text
const pay = fs.readFileSync("src/components/payment/PaymentIcons.tsx", "utf-8");
console.log("\n=== PAYMENT ICONS ===");
console.log("Has SVG:", pay.includes("<svg"));
const payLabels = ["Visa", "Mastercard", "American Express", "PayPal", "Apple Pay", "Google Pay", "Discover"];
for (const label of payLabels) {
  console.log("  " + label + ":", pay.includes('aria-label="' + label + '"'));
}

// Check return window is 7 days everywhere
console.log("\n=== 7-DAY RETURN CHECK ===");
const returns = fs.readFileSync("src/app/policies/returns/page.tsx", "utf-8");
console.log("Returns page mentions 7:", returns.includes("7"));
console.log("Returns page has 30-day:", /30.?day/i.test(returns));
const rwMatch = config.match(/returnWindowDays:\s*(\d+)/);
console.log("Config returnWindowDays:", rwMatch ? rwMatch[1] : "NOT FOUND");

// Check structured data
console.log("\n=== STRUCTURED DATA ===");
const sd = fs.readFileSync("src/components/seo/StructuredData.tsx", "utf-8");
console.log("ProductJsonLd:", sd.includes("Product"));
console.log("BreadcrumbJsonLd:", sd.includes("BreadcrumbList"));
console.log("FaqJsonLd:", sd.includes("FAQPage"));
const productPage = fs.readFileSync("src/app/product/[slug]/page.tsx", "utf-8");
console.log("Product page uses ProductJsonLd:", productPage.includes("ProductJsonLd"));
console.log("Product page uses BreadcrumbJsonLd:", productPage.includes("BreadcrumbJsonLd"));
const faqPage = fs.readFileSync("src/app/faq/page.tsx", "utf-8");
console.log("FAQ page uses FaqJsonLd:", faqPage.includes("FaqJsonLd"));

// Check search
console.log("\n=== SEARCH ===");
console.log("SearchModal exists:", fs.existsSync("src/components/layout/SearchModal.tsx"));
const header = fs.readFileSync("src/components/layout/Header.tsx", "utf-8");
console.log("Header uses SearchModal:", header.includes("SearchModal"));

// Check sitemap and robots
console.log("\n=== SEO FILES ===");
console.log("sitemap.ts:", fs.existsSync("src/app/sitemap.ts"));
console.log("robots.txt:", fs.existsSync("public/robots.txt"));
console.log("icon.svg:", fs.existsSync("src/app/icon.svg"));

// Check for JAMS arbitration
const terms = fs.readFileSync("src/app/policies/terms/page.tsx", "utf-8");
console.log("\n=== TERMS CHECKS ===");
console.log("JAMS arbitration:", terms.includes("JAMS"));
console.log("Class action waiver:", terms.includes("class action") || terms.includes("Class Action Waiver"));
console.log("Delaware law:", terms.includes("Delaware"));

// Check privacy CCPA
const privacy = fs.readFileSync("src/app/policies/privacy/page.tsx", "utf-8");
console.log("\n=== PRIVACY CHECKS ===");
console.log("CCPA:", privacy.includes("CCPA"));
console.log("Do Not Sell section:", privacy.includes("Do Not Sell"));
console.log("Right to Delete:", privacy.includes("Right to Delete"));

// Check Prop 65
const prop65 = fs.readFileSync("src/app/policies/prop-65/page.tsx", "utf-8");
console.log("\n=== PROP 65 CHECKS ===");
console.log("WARNING text:", prop65.includes("WARNING"));
console.log("OEHHA link:", prop65.includes("oehha"));

// Check warranty
const warranty = fs.readFileSync("src/app/policies/warranty/page.tsx", "utf-8");
console.log("\n=== WARRANTY CHECKS ===");
console.log("Electronic warranty:", warranty.includes("warrantyElectronicMonths") && /warrantyElectronicMonths:\s*12/.test(config));
console.log("Non-electronic warranty:", warranty.includes("warrantyNonElectronicDays") && /warrantyNonElectronicDays:\s*90/.test(config));

// Check cookie banner
const cookie = fs.readFileSync("src/components/layout/CookieBanner.tsx", "utf-8");
console.log("\n=== COOKIE BANNER ===");
console.log("Got it button:", cookie.includes("Got it"));
console.log("No Accept/Decline:", !cookie.includes("Accept") && !cookie.includes("Decline"));
