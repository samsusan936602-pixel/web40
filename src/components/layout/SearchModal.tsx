"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, X, Search as SearchIcon } from "lucide-react";
import { getAllProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    if (!query.trim()) return [];

    const q = query.toLowerCase();
    return getAllProducts()
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="p-2 text-ink hover:text-gold transition-colors"
      >
        <Search size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 z-[90] backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl pointer-events-auto overflow-hidden"
              >
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border-soft">
                  <SearchIcon size={20} className="text-ink-secondary shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products..."
                    className="flex-1 text-base outline-none bg-transparent text-ink placeholder:text-ink-secondary"
                  />
                  <button
                    onClick={() => setOpen(false)}
                    className="p-1 rounded-full hover:bg-surface-alt"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="max-h-[60vh] overflow-y-auto">
                  {query.trim() && results.length === 0 && (
                    <div className="px-5 py-12 text-center text-ink-secondary">
                      No products found for &quot;{query}&quot;
                    </div>
                  )}
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      href={`/product/${p.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center gap-4 px-5 py-3 hover:bg-surface-alt transition-colors border-b border-border-soft last:border-0"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.images[0]?.url}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{p.title}</p>
                        <p className="text-xs text-ink-secondary capitalize">{p.category.replace("-", " ")}</p>
                      </div>
                      <span className="text-sm font-bold text-gold">{formatPrice(p.price)}</span>
                    </Link>
                  ))}
                </div>

                {!query.trim() && (
                  <div className="px-5 py-8 text-center text-sm text-ink-secondary">
                    Start typing to search our {getAllProducts().length} products
                  </div>
                )}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
