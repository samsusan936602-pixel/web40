"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Footprints, Brush, Package, Plane, LayoutGrid } from "lucide-react";
import { productCategories } from "@/config/site";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Footprints,
  Brush,
  Package,
  Plane,
  LayoutGrid,
};

export function CategoryGrid() {
  return (
    <section className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-dark">
            Shop by Category
          </h2>
          <p className="mt-3 text-ink-secondary max-w-2xl mx-auto">
            Find exactly what you need to keep your footwear looking brand new.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {productCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Sparkles;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-surface-alt border border-border-soft card-hover"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-dark/5 to-dark/20 group-hover:from-gold/5 group-hover:to-gold/20 transition-all duration-500" />
                  <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold transition-all duration-300">
                      <Icon size={24} className="text-gold group-hover:text-dark transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-dark">{cat.name}</h3>
                    <p className="text-xs text-ink-secondary mt-1 line-clamp-2">{cat.description}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
