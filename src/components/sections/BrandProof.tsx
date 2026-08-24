"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Sparkles, Truck } from "lucide-react";

const stats = [
  { icon: Sparkles, value: "6", label: "Care Categories" },
  { icon: Truck, value: "$75", label: "Free Shipping Threshold" },
  { icon: ShieldCheck, value: "7-Day", label: "Return Window" },
  { icon: BadgeCheck, value: "1-Year", label: "Electronic Warranty" },
];

export function BrandProof() {
  return (
    <section className="py-20 bg-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Care, Storage, and Protection in One Place
          </h2>
          <p className="mt-3 text-white/60 max-w-2xl mx-auto">
            Purpose-built essentials for the everyday rituals that keep footwear looking its best.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-4">
                <stat.icon size={24} className="text-gold" />
              </div>
              <p className="text-3xl font-bold font-display text-gold">{stat.value}</p>
              <p className="text-sm text-white/60 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
