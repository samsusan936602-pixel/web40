"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal >= siteConfig.freeShippingThreshold || subtotal === 0 ? 0 : siteConfig.defaultShippingCost;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag size={64} className="text-border-soft mb-6" />
        <h1 className="text-2xl font-bold font-display text-dark mb-2">Your cart is empty</h1>
        <p className="text-ink-secondary mb-6">Discover our premium footwear care products.</p>
        <Link href="/shop" className="btn-gold">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-display text-dark mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div
                key={`${item.productId}-${item.variantId}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-4 flex gap-4 border border-border-soft"
              >
                <Link href={`/product/${item.slug}`} className="w-24 h-24 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.slug}`}>
                    <h3 className="text-sm font-medium text-ink hover:text-gold transition-colors">{item.title}</h3>
                  </Link>
                  <p className="text-xs text-ink-secondary mt-1">{item.variantTitle}</p>
                  <p className="text-sm font-bold text-gold mt-1">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="w-8 h-8 rounded border border-border-soft flex items-center justify-center hover:border-gold">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="w-8 h-8 rounded border border-border-soft flex items-center justify-center hover:border-gold">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.variantId)} className="text-error hover:text-error/80 ml-auto">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-dark">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-border-soft sticky top-24">
              <h2 className="text-lg font-bold font-display text-dark mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Subtotal</span>
                  <span className="font-medium text-ink">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Shipping</span>
                  <span className="font-medium text-ink">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gold">
                    Add {formatPrice(siteConfig.freeShippingThreshold - subtotal)} more for free shipping
                  </p>
                )}
                <div className="pt-3 border-t border-border-soft flex justify-between">
                  <span className="font-bold text-ink">Total</span>
                  <span className="text-xl font-bold text-dark">{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-primary w-full mt-6">
                Checkout
                <ArrowRight size={18} />
              </Link>
              <Link href="/shop" className="block text-center text-sm text-ink-secondary hover:text-gold mt-4">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
