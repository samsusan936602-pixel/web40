# SOLEDEPT Homepage Refresh Design

## Goal

Strengthen the homepage's premium footwear-care proposition without synthesizing any catalog product imagery, while making payment acceptance feel more polished and restoring a clean lint baseline.

## Approved visual direction

Use the selected third image-generation result: a dark artisan care scene with a gloved hand brushing an unbranded suede boot, with quiet left-side negative space for the existing hero copy. The generated image is atmospheric campaign photography only. It must not be presented as a purchasable item, product result, review, or performance claim.

## Hero composition

- Put the selected image in `public/marketing/` as the full-bleed Hero background.
- Add a dark left-to-right overlay so the existing white and gold headline remains readable at all breakpoints.
- Add a compact foreground rail of existing locally hosted, authentic care-product photos on large screens. These images come only from the current product catalog and link to the corresponding product pages.
- Keep the mobile Hero focused: the background remains visible, product rail is removed, and the existing primary conversion action remains available.
- Correct the Hero inventory figure to the actual product count and remove the fabricated social-proof/rating block instead of introducing unsupported claims.

## Supporting marketing imagery

- Replace the Brand Story's catalog-product image with a second, non-product marketing image after the Hero visual is in place.
- Do not generate product containers, retail packaging, logos, product ratings, testimonials, or before/after claims.

## Payment marks

- Retain accessible SVG payment marks for Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Render every mark in a consistent 48x32 card with a subtle border, quiet surface, and equal visual weight; no plain-text payment list is allowed.

## Product and quality scope

- Add enough authentic leather-care products from the existing cached Shopify sources to bring the category to 15 while keeping all product rules: 3 variants, 2 unique local images, and no non-care footwear.
- Resolve every existing lint error and warning without disabling lint rules globally.
- Verify the product and policy audits, lint, and production build after implementation.
