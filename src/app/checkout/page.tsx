import { CheckoutPage } from "@/components/cart/CheckoutPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your purchase securely.",
};

export default function Checkout() {
  return <CheckoutPage />;
}
