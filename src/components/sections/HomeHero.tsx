"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const heroProducts = [
  {
    title: "Cleaning Solution",
    href: "/product/reshoevn8r-shoe-cleaning-solution-uk",
    image: "/products/product-f90403e6e81a.jpg",
  },
  {
    title: "Shoe Deodorizer",
    href: "/product/reshoevn8r-shoe-deodorizer",
    image: "/products/product-38e32ec836d5.jpg",
  },
  {
    title: "Sneaker Wipes",
    href: "/product/reshoevn8r-30-pack-sneaker-wipes",
    image: "/products/product-258b8a8e092a.jpg",
  },
];

const particles = Array.from({ length: 12 }, (_, index) => ({
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  duration: 4 + (index % 5),
  delay: (index % 4) * 0.75,
}));

export function HomeHero() {
  return (
    <section className="relative min-h-[90vh] bg-dark overflow-hidden flex items-center">
      {/* Animated background */}
      <Image
        src="/marketing/soledept-hero-suede-care.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/20" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            initial={{
              x: particle.x + "%",
              y: particle.y + "%",
              opacity: 0,
            }}
            animate={{
              y: ["100%", "0%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
            style={{ left: `${(i * 8.3) % 100}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6"
          >
            <Sparkles size={14} />
            Premium Footwear Care & Organization
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display text-white leading-[1.05] tracking-tight"
          >
            Keep Your Kicks
            <span className="block text-gradient-gold">Pristine.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed"
          >
            Professional-grade sneaker care, leather conditioning, suede protection,
            and storage solutions. Everything you need to protect your collection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop" className="btn-gold text-base group">
              Shop Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about" className="btn-outline text-base border-white/30 text-white hover:bg-white hover:text-dark">
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex items-center gap-3 sm:gap-8"
          >
            <div className="flex-1 min-w-0">
              <p className="text-3xl font-bold text-gold font-display">6</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Care Categories</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-3xl font-bold text-gold font-display">$75</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Free Shipping</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-3xl font-bold text-gold font-display">7-Day</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Returns</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="hidden 2xl:flex absolute right-8 top-1/2 -translate-y-1/2 gap-3"
        >
          {heroProducts.map((product) => (
            <Link
              key={product.href}
              href={product.href}
              className="group w-28 xl:w-32 overflow-hidden rounded-2xl border border-white/15 bg-black/35 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="relative aspect-square bg-white/95">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="128px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                {product.title}
              </p>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
