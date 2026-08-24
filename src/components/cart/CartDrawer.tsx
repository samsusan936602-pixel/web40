"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function CartDrawer() {
  const { isCartOpen, closeCart, items, removeItem, updateQuantity, getSubtotal } =
    useCartStore();
  const subtotal = getSubtotal();
  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const progress = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col pointer-events-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border-soft">
                <h2 className="text-lg font-bold font-display text-dark flex items-center gap-2">
                  <ShoppingBag size={20} className="text-gold" />
                  Your Cart
                </h2>
                <button
                  onClick={closeCart}
                  className="p-1.5 rounded-full hover:bg-surface-alt transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Free shipping progress */}
              <div className="px-6 py-3 bg-surface-alt">
                {remaining > 0 ? (
                  <p className="text-xs text-ink-secondary mb-1">
                    Add{" "}
                    <span className="font-semibold text-gold">
                      {formatPrice(remaining)}
                    </span>{" "}
                    more for FREE shipping
                  </p>
                ) : (
                  <p className="text-xs text-success font-medium mb-1">
                    You&apos;ve unlocked FREE shipping!
                  </p>
                )}
                <div className="h-1.5 bg-border-soft rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gold rounded-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <ShoppingBag size={48} className="text-border-soft mb-4" />
                    <p className="text-ink-secondary mb-4">Your cart is empty</p>
                    <Link
                      href="/shop"
                      onClick={closeCart}
                      className="btn-gold text-sm"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={`${item.productId}-${item.variantId}`}
                        className="flex gap-3"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-ink truncate">
                            {item.title}
                          </h3>
                          <p className="text-xs text-ink-secondary">
                            {item.variantTitle}
                          </p>
                          <p className="text-sm font-semibold text-gold mt-1">
                            {formatPrice(item.price)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity - 1
                                )
                              }
                              className="p-1 rounded hover:bg-surface-alt"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity + 1
                                )
                              }
                              className="p-1 rounded hover:bg-surface-alt"
                            >
                              <Plus size={14} />
                            </button>
                            <button
                              onClick={() =>
                                removeItem(item.productId, item.variantId)
                              }
                              className="p-1 rounded hover:bg-surface-alt ml-auto text-error"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-4 border-t border-border-soft">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-ink-secondary">Subtotal</span>
                    <span className="text-lg font-bold text-dark">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href="/cart"
                      onClick={closeCart}
                      className="btn-outline flex-1 text-sm"
                    >
                      View Cart
                    </Link>
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="btn-primary flex-1 text-sm"
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
