# SOLEDEPT Homepage Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic Hero with the selected care-focused visual direction, polish payment marks, restore lint cleanliness, and raise leather-care to fifteen compliant products.

**Architecture:** Marketing imagery lives in `public/marketing/` and is referenced only by homepage sections. `HomeHero` continues to own copy and conversion actions but gains a catalog-derived product rail. Payment marks remain SVG for accessibility and policy compliance. Product rebuilding remains the single data-source flow rather than hand-authoring fictional records.

**Tech Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, Node test runner, ESLint.

---

### Task 1: Add and validate the selected campaign asset

**Files:**
- Create: `public/marketing/soledept-hero-suede-care.png`
- Create: `scripts/homepage-assets.test.mjs`

- [ ] Copy the selected image-generation output into the marketing asset directory.
- [ ] Write a failing Node test asserting the Hero references `/marketing/soledept-hero-suede-care.png` and that the image file exists.
- [ ] Run `node --test scripts/homepage-assets.test.mjs` and confirm it fails before the Hero is updated.
- [ ] Update `HomeHero.tsx` to use the background image and responsive contrast overlay.
- [ ] Re-run `node --test scripts/homepage-assets.test.mjs` and confirm it passes.

### Task 2: Strengthen Hero product presentation

**Files:**
- Modify: `src/components/sections/HomeHero.tsx`
- Modify: `src/components/sections/BrandProof.tsx`
- Modify: `scripts/homepage-assets.test.mjs`

- [ ] Extend the failing test to require catalog-sourced product links and no unsupported social-proof copy.
- [ ] Run the test and confirm failure.
- [ ] Add a desktop-only, three-item foreground rail using real local product images and product hrefs; calculate the displayed product count from the local catalog or show the verified number.
- [ ] Remove the fabricated rating/customer claims in `BrandProof.tsx`.
- [ ] Re-run the test and confirm pass.

### Task 3: Normalize payment mark presentation

**Files:**
- Modify: `src/components/payment/PaymentIcons.tsx`
- Modify: `scripts/check-policies.test.mjs`

- [ ] Write a failing assertion that all seven accessible SVG payment marks are wrapped in one shared visual-card treatment.
- [ ] Run `node --test scripts/check-policies.test.mjs` and confirm failure.
- [ ] Refactor the SVG wrapper sizing, surface, border, and spacing while preserving each payment mark aria label.
- [ ] Re-run the test and confirm pass.

### Task 4: Restore the lint baseline

**Files:**
- Modify: `src/app/policies/{cookie,privacy,shipping,terms}/page.tsx`
- Modify: `src/components/layout/{CookieBanner,Header,SearchModal}.tsx`
- Modify: `src/components/sections/HomeHero.tsx`
- Modify: scripts reported by ESLint

- [ ] Add a failing `scripts/lint.test.mjs` that executes `npm run lint` and expects status zero.
- [ ] Run `node --test scripts/lint.test.mjs` and confirm failure.
- [ ] Escape JSX entities, replace synchronous effect state initialization with safe lazy/client state patterns, make hero particle motion deterministic, and rename unused script bindings with `_` prefixes.
- [ ] Re-run the lint test and confirm pass with zero warnings.

### Task 5: Expand leather-care through the source pipeline

**Files:**
- Modify: `scripts/rebuild-products.mjs`
- Regenerate: `src/lib/data/products.ts`, `public/products/`
- Modify: `scripts/audit.mjs`

- [ ] Add a failing product-audit assertion for exactly fifteen leather-care products while preserving all existing catalog constraints.
- [ ] Run `node scripts/audit.mjs` and confirm the assertion fails at the current count of ten.
- [ ] Adjust only the source-pipeline category selection to include five qualifying cached Shopify leather-care products; run the rebuild and image localization pipeline.
- [ ] Run `node scripts/audit.mjs` and confirm fifteen leather-care products, 70+ total products, at least three variants, at least two unique local images, and no duplicate cross-product images.

### Task 6: Full verification and design QA

**Files:**
- Create: `design-qa.md`

- [ ] Run `node --test scripts/check-policies.test.mjs scripts/homepage-assets.test.mjs scripts/lint.test.mjs`.
- [ ] Run `node scripts/audit.mjs`, `node scripts/check-policies.mjs`, `npm run lint`, and `npm run build`.
- [ ] Capture the homepage at desktop and mobile widths, compare the visible Hero against the selected visual reference, fix any P0-P2 issue, and save `design-qa.md` with `final result: passed`.
