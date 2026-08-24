"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, Lock } from "lucide-react";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PaymentIcons } from "@/components/payment/PaymentIcons";

type Step = "contact" | "address" | "review";

export function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const addToast = useToastStore((s) => s.addToast);
  const [step, setStep] = useState<Step>("contact");
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", phone: "",
    address: "", apartment: "", city: "", state: "", zip: "", country: "United States",
  });
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const shipping = subtotal >= siteConfig.freeShippingThreshold ? 0 : siteConfig.defaultShippingCost;
  const total = subtotal + shipping;

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleContactNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.firstName || !form.lastName) {
      addToast("Please fill in all required fields", "error");
      return;
    }
    setStep("address");
  };

  const handleAddressNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.address || !form.city || !form.state || !form.zip) {
      addToast("Please fill in all required fields", "error");
      return;
    }
    setStep("review");
  };

  const handlePlaceOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const paymentDetails = new FormData(event.currentTarget);
    const requiredFields = ["cardholder", "card-number", "card-expiry", "card-cvc"];
    if (requiredFields.some((field) => !paymentDetails.get(field)?.toString().trim())) return;

    const id = `SD-${Date.now().toString(36).toUpperCase()}`;
    setOrderId(id);
    clearCart();
    addToast("Order placed successfully!", "success");
  };

  if (orderId) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 rounded-full bg-success flex items-center justify-center mb-6"
        >
          <Check size={40} className="text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold font-display text-dark mb-2">Order Confirmed!</h1>
        <p className="text-ink-secondary mb-1">Thank you for your purchase.</p>
        <p className="text-sm text-ink-secondary mb-6">Order ID: <span className="font-bold text-gold">{orderId}</span></p>
        <p className="text-sm text-ink-secondary max-w-md text-center mb-8">
          A confirmation email has been sent to {form.email}. Your order will be processed within 1-2 business days.
        </p>
        <button onClick={() => router.push("/shop")} className="btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-ink-secondary mb-4">Your cart is empty.</p>
        <button onClick={() => router.push("/shop")} className="btn-gold">Shop Now</button>
      </div>
    );
  }

  const steps: { key: Step; label: string }[] = [
    { key: "contact", label: "Contact" },
    { key: "address", label: "Address" },
    { key: "review", label: "Review" },
  ];

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-display text-dark mb-8">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
                step === s.key ? "bg-dark text-white" : "bg-white text-ink-secondary border border-border-soft"
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                  step === s.key ? "bg-gold text-dark" : "bg-surface-alt"
                }`}>{i + 1}</span>
                {s.label}
              </div>
              {i < steps.length - 1 && <ChevronRight size={16} className="text-ink-secondary" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === "contact" && (
                <motion.form
                  key="contact"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleContactNext}
                  className="bg-white rounded-xl p-6 border border-border-soft space-y-4"
                >
                  <h2 className="text-lg font-bold font-display text-dark">Contact Information</h2>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1 block">Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => updateForm("email", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">First Name *</label>
                      <input type="text" required value={form.firstName} onChange={(e) => updateForm("firstName", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">Last Name *</label>
                      <input type="text" required value={form.lastName} onChange={(e) => updateForm("lastName", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1 block">Phone</label>
                    <input type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <button type="submit" className="btn-primary w-full">Continue to Shipping</button>
                </motion.form>
              )}

              {step === "address" && (
                <motion.form
                  key="address"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleAddressNext}
                  className="bg-white rounded-xl p-6 border border-border-soft space-y-4"
                >
                  <h2 className="text-lg font-bold font-display text-dark">Shipping Address</h2>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1 block">Address *</label>
                    <input type="text" required value={form.address} onChange={(e) => updateForm("address", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1 block">Apartment, suite, etc.</label>
                    <input type="text" value={form.apartment} onChange={(e) => updateForm("apartment", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">City *</label>
                      <input type="text" required value={form.city} onChange={(e) => updateForm("city", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">State *</label>
                      <input type="text" required value={form.state} onChange={(e) => updateForm("state", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">ZIP Code *</label>
                      <input type="text" required value={form.zip} onChange={(e) => updateForm("zip", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">Country</label>
                      <select value={form.country} onChange={(e) => updateForm("country", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50">
                        <option>United States</option>
                        <option>Canada</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep("contact")} className="btn-outline flex-1">Back</button>
                    <button type="submit" className="btn-primary flex-1">Continue to Review</button>
                  </div>
                </motion.form>
              )}

              {step === "review" && (
                <motion.form
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handlePlaceOrder}
                  className="bg-white rounded-xl p-6 border border-border-soft space-y-4"
                >
                  <h2 className="text-lg font-bold font-display text-dark">Review Your Order</h2>

                  <div className="space-y-3">
                    <div className="p-3 bg-surface-alt rounded-lg">
                      <p className="text-xs font-semibold text-ink-secondary uppercase mb-1">Contact</p>
                      <p className="text-sm text-ink">{form.firstName} {form.lastName}</p>
                      <p className="text-sm text-ink">{form.email}</p>
                      {form.phone && <p className="text-sm text-ink">{form.phone}</p>}
                    </div>
                    <div className="p-3 bg-surface-alt rounded-lg">
                      <p className="text-xs font-semibold text-ink-secondary uppercase mb-1">Ship To</p>
                      <p className="text-sm text-ink">{form.address} {form.apartment}</p>
                      <p className="text-sm text-ink">{form.city}, {form.state} {form.zip}</p>
                      <p className="text-sm text-ink">{form.country}</p>
                    </div>
                    <div className="p-3 bg-surface-alt rounded-lg">
                      <p className="text-xs font-semibold text-ink-secondary uppercase mb-2">Items</p>
                      {items.map((item) => (
                        <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm py-1">
                          <span className="text-ink">{item.title} ({item.variantTitle}) x{item.quantity}</span>
                          <span className="text-ink font-medium">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-border-soft p-4 space-y-4">
                    <h3 className="font-semibold text-dark">Payment Details</h3>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">Cardholder Name</label>
                      <input
                        name="cardholder"
                        type="text"
                        autoComplete="cc-name"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1 block">Card Number</label>
                      <input
                        name="card-number"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        pattern="[0-9 ]{12,23}"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-ink mb-1 block">Expiration Date</label>
                        <input
                          name="card-expiry"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                          required
                          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-ink mb-1 block">CVC</label>
                        <input
                          name="card-cvc"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          pattern="[0-9]{3,4}"
                          required
                          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep("address")} className="btn-outline flex-1">Back</button>
                    <button type="submit" className="btn-gold flex-1">
                      <Lock size={16} />
                      Place Order ({formatPrice(total)})
                    </button>
                  </div>
                  <div className="pt-2">
                    <PaymentIcons />
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-border-soft sticky top-24">
              <h2 className="text-lg font-bold font-display text-dark mb-4">Summary</h2>
              <div className="space-y-2 text-sm mb-4">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between">
                    <span className="text-ink-secondary truncate pr-2">{item.title} x{item.quantity}</span>
                    <span className="text-ink font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-border-soft space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="pt-2 border-t border-border-soft flex justify-between">
                  <span className="font-bold text-ink">Total</span>
                  <span className="text-xl font-bold text-dark">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
