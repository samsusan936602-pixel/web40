import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const heroPath = path.join(process.cwd(), "src", "components", "sections", "HomeHero.tsx");
const heroAssetPath = path.join(process.cwd(), "public", "marketing", "soledept-hero-suede-care.png");
const brandProofPath = path.join(process.cwd(), "src", "components", "sections", "BrandProof.tsx");
const brandStoryPath = path.join(process.cwd(), "src", "components", "sections", "BrandStory.tsx");
const brandStoryAssetPath = path.join(process.cwd(), "public", "marketing", "soledept-brand-story-organized-entry.png");
const cookieBannerPath = path.join(process.cwd(), "src", "components", "layout", "CookieBanner.tsx");
const headerPath = path.join(process.cwd(), "src", "components", "layout", "Header.tsx");

test("the Hero uses the selected suede-care campaign asset", () => {
  const hero = fs.readFileSync(heroPath, "utf8");

  assert.equal(fs.existsSync(heroAssetPath), true);
  assert.match(hero, /\/marketing\/soledept-hero-suede-care\.png/);
});

test("the homepage foreground uses real catalog products and avoids fabricated social proof", () => {
  const hero = fs.readFileSync(heroPath, "utf8");
  const brandProof = fs.readFileSync(brandProofPath, "utf8");

  assert.match(hero, /reshoevn8r-shoe-cleaning-solution-uk/);
  assert.match(hero, /reshoevn8r-shoe-deodorizer/);
  assert.match(hero, /reshoevn8r-30-pack-sneaker-wipes/);
  assert.match(hero, /hidden 2xl:flex/);
  assert.equal((hero.match(/className="flex-1 min-w-0"/g) ?? []).length, 3);
  assert.doesNotMatch(brandProof, /Happy Customers|Average Rating|4\.8\/5/);
});

test("the brand story uses a dedicated editorial asset and verifiable positioning", () => {
  const brandStory = fs.readFileSync(brandStoryPath, "utf8");

  assert.equal(fs.existsSync(brandStoryAssetPath), true);
  assert.match(brandStory, /\/marketing\/soledept-brand-story-organized-entry\.png/);
  assert.doesNotMatch(brandStory, /Est\.\s*2024|tested\s+rigorously|rare Jordans/i);
});

test("the cookie banner defers client-only consent state until after hydration", () => {
  const cookieBanner = fs.readFileSync(cookieBannerPath, "utf8");

  assert.match(cookieBanner, /useSyncExternalStore/);
  assert.match(cookieBanner, /const getServerCookieConsent = \(\) => true/);
  assert.doesNotMatch(cookieBanner, /useState\(\(\) => typeof window/);
});

test("the cart quantity waits for persisted state to hydrate", () => {
  const header = fs.readFileSync(headerPath, "utf8");

  assert.match(header, /useSyncExternalStore/);
  assert.match(header, /isCartHydrated && totalItems > 0/);
});
