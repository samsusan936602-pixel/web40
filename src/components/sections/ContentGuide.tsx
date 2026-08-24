"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";

const guides = [
  {
    title: "How to Clean White Sneakers",
    excerpt: "Keep your white kicks looking box-fresh with our step-by-step cleaning guide.",
    href: "/faq",
    tag: "Sneaker Care",
  },
  {
    title: "Suede Care: Do's and Don'ts",
    excerpt: "Learn the proper techniques for cleaning and protecting delicate suede materials.",
    href: "/faq",
    tag: "Suede Care",
  },
  {
    title: "Choosing the Right Shoe Tree",
    excerpt: "Discover which shoe tree material and size is best for your footwear collection.",
    href: "/faq",
    tag: "Storage",
  },
];

export function ContentGuide() {
  return (
    <section className="py-20 bg-surface-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-dark">
            Care Guides
          </h2>
          <p className="mt-3 text-ink-secondary">Expert tips to keep your footwear in top condition.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <motion.div
              key={guide.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link
                href={guide.href}
                className="group block bg-white rounded-xl p-6 border border-border-soft card-hover h-full"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-gold uppercase tracking-wider mb-3">
                  <BookOpen size={14} />
                  {guide.tag}
                </div>
                <h3 className="text-lg font-bold font-display text-dark mb-2 group-hover:text-gold transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                  {guide.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-gold">
                  Read More
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
