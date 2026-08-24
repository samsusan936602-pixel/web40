import { CartPage } from "@/components/cart/CartPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your cart and proceed to checkout.",
};

export default function Cart() {
  return <CartPage />;
}
