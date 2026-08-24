import { Suspense } from "react";
import { ShopContent } from "@/components/shop/ShopContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our full collection of premium footwear care products including sneaker cleaners, leather conditioners, suede protectors, shoe trees, travel bags, and complete care kits.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin-slow w-10 h-10 border-4 border-gold border-t-transparent rounded-full" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
