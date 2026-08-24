"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, RefreshCw, Headphones } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
  { icon: RefreshCw, title: "7-Day Returns", desc: "Hassle-free policy" },
  { icon: ShieldCheck, title: "Secure Payment", desc: "256-bit SSL encryption" },
  { icon: Headphones, title: "Expert Support", desc: "Dedicated customer care" },
];

export function TrustBar() {
  return (
    <section className="bg-white border-b border-border-soft py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-surface-alt flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-gold" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="text-xs text-ink-secondary">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
