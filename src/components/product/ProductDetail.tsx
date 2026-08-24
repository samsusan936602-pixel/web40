"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Check, ChevronRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore, useToastStore } from "@/lib/store";
import { productCategories } from "@/config/site";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const category = productCategories.find((c) => c.slug === product.category);
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

  const handleAddToCart = () => {
    if (!selectedVariant.available) {
      addToast("This variant is currently unavailable", "error");
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images[0]?.url || "",
      price: selectedVariant.price,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      quantity,
    });
    addToast(`${product.title} added to cart`);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs text-ink-secondary">
          <Link href="/" className="hover:text-gold">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-gold">Shop</Link>
          <ChevronRight size={12} />
          {category && (
            <>
              <Link href={`/shop?category=${category.slug}`} className="hover:text-gold">
                {category.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-ink truncate">{product.title}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[selectedImage]?.url}
                alt={product.images[selectedImage]?.alt || product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-gold" : "border-transparent"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl font-bold font-display text-dark">{product.title}</h1>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-2xl font-bold text-dark">
                {formatPrice(selectedVariant.price)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-ink-secondary line-through">
                  {formatPrice(product.compareAtPrice!)}
                </span>
              )}
              {hasDiscount && (
                <span className="bg-error text-white text-xs font-bold px-2 py-1 rounded">
                  SAVE {formatPrice(product.compareAtPrice! - product.price)}
                </span>
              )}
            </div>

            <div className="mt-6 prose-product">
              <p className="text-ink-secondary leading-relaxed">{product.description}</p>
            </div>

            {/* Variants */}
            <div className="mt-8">
              <label className="text-sm font-semibold text-ink mb-3 block">
                Select Option
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={!variant.available}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${
                      selectedVariant.id === variant.id
                        ? "border-gold bg-gold/5 text-dark"
                        : variant.available
                        ? "border-border-soft text-ink hover:border-gold"
                        : "border-border-soft text-ink-secondary opacity-50 cursor-not-allowed line-through"
                    }`}
                  >
                    {variant.title}
                    {!variant.available && " (Sold Out)"}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <label className="text-sm font-semibold text-ink mb-3 block">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-border-soft flex items-center justify-center hover:border-gold"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-border-soft flex items-center justify-center hover:border-gold"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8 flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant.available}
                className="btn-primary flex-1 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={20} />
                {selectedVariant.available ? "Add to Cart" : "Sold Out"}
              </button>
            </div>

            {/* SKU */}
            <div className="mt-6 flex items-center gap-4 text-sm text-ink-secondary">
              <span>SKU: {selectedVariant.sku}</span>
              {selectedVariant.available ? (
                <span className="flex items-center gap-1 text-success">
                  <Check size={14} /> In Stock
                </span>
              ) : (
                <span className="text-error">Out of Stock</span>
              )}
            </div>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-border-soft">
              <div className="text-center">
                <p className="text-xs font-semibold text-ink">7-Day</p>
                <p className="text-xs text-ink-secondary">Returns</p>
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-ink">Secure</p>
                <p className="text-xs text-ink-secondary">Checkout</p>
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-ink">Free Ship</p>
                <p className="text-xs text-ink-secondary">Over $75</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
