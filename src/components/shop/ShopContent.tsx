"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { getAllProducts } from "@/lib/data/products";
import { productCategories } from "@/config/site";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";

export function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("featured");

  const allProducts = useMemo(() => getAllProducts(), []);

  const filtered = useMemo(() => {
    let result = selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

    switch (sortBy) {
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }, [allProducts, selectedCategory, sortBy]);

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <div className="bg-dark text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold font-display"
          >
            Shop All Products
          </motion.h1>
          <p className="mt-2 text-white/60">
            {filtered.length} products available
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === "all"
                  ? "bg-dark text-white"
                  : "bg-white text-ink border border-border-soft hover:border-gold"
              }`}
            >
              All
            </button>
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-dark text-white"
                    : "bg-white text-ink border border-border-soft hover:border-gold"
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-ink-secondary" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border-soft bg-white text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-ink-secondary">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
