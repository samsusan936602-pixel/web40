"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore, useToastStore } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const firstAvailable = product.variants.find((v) => v.available) || product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstAvailable || !firstAvailable.available) {
      addToast("This variant is currently unavailable", "error");
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images[0]?.url || "",
      price: firstAvailable.price,
      variantId: firstAvailable.id,
      variantTitle: firstAvailable.title,
      quantity: 1,
    });
    addToast(`${product.title} added to cart`);
  };

  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-alt card-hover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]?.url}
            alt={product.images[0]?.alt || product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 bg-error text-white text-xs font-bold px-2 py-1 rounded">
              SALE
            </span>
          )}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gold hover:text-dark"
            aria-label="Quick add to cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
        <div className="mt-3">
          <h3 className="text-sm font-medium text-ink line-clamp-1 group-hover:text-gold transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base font-bold text-dark">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-ink-secondary line-through">
                {formatPrice(product.compareAtPrice!)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
