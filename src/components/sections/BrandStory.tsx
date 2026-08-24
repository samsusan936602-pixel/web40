"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-alt">
              <Image
                src="/marketing/soledept-brand-story-organized-entry.png"
                alt="A warm, organized entryway with neatly stored leather boots"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold text-dark px-6 py-4 rounded-xl shadow-xl hidden sm:block">
              <p className="text-2xl font-bold font-display">6 Categories</p>
              <p className="text-xs uppercase tracking-wider">Care · Storage · Travel</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-dark mb-6">
              Care Has a Place
            </h2>
            <div className="space-y-4 text-ink-secondary leading-relaxed">
              <p>
                SOLEDEPT brings footwear care, storage, and travel essentials into one
                focused collection. Our goal is to make it easier to find the tools that
                fit the material, routine, and space you have.
              </p>
              <p>
                Browse dedicated selections for sneaker care, leather care, suede care,
                shoe storage, travel, and complete care kits. Each category is organized
                around a clear use case, so maintaining your footwear feels considered
                rather than complicated.
              </p>
              <p>
                From an everyday pair by the door to a collection worth organizing, we
                believe good care starts with having the right essentials within reach.
              </p>
            </div>
            <Link href="/about" className="btn-primary mt-8 group">
              Learn More About Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
