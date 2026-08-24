"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      { q: "How long does order processing take?", a: "Orders are processed within 1-2 business days. You will receive a confirmation email with tracking information once your order ships." },
      { q: "What are your shipping rates?", a: `Shipping is FREE on all orders over $${siteConfig.freeShippingThreshold}. For orders under $${siteConfig.freeShippingThreshold}, standard shipping is $${siteConfig.defaultShippingCost}.` },
      { q: "Do you ship internationally?", a: "Currently, we only ship within the United States. We are working on expanding to international destinations." },
      { q: "How long does delivery take?", a: "Standard delivery takes 3-7 business days after processing. Expedited shipping options are available at checkout." },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      { q: "What is your return policy?", a: `We offer a ${siteConfig.returnWindowDays}-day return window from the date of delivery. Items must be unused and in original packaging.` },
      { q: "How do I start a return?", a: "Contact our support team at " + siteConfig.email + " with your order number. We will provide a return authorization and instructions." },
      { q: "When will I receive my refund?", a: "Refunds are processed within 5-7 business days after we receive the returned item. The refund will be issued to your original payment method." },
      { q: "Are there items that cannot be returned?", a: "Final sale items, opened cleaning solutions, and used products cannot be returned for hygiene and safety reasons." },
    ],
  },
  {
    category: "Product Care",
    questions: [
      { q: "Are your cleaning solutions safe for all materials?", a: "Our cleaning solutions are formulated to be safe on most materials including leather, mesh, knit, canvas, and rubber. Always test on a small inconspicuous area first." },
      { q: "How often should I clean my sneakers?", a: "For regular wear, we recommend cleaning every 2-3 weeks. For collection pieces, a gentle dusting and conditioning every month is ideal." },
      { q: "Can I use sneaker cleaning products on suede?", a: "Use only suede-specific products on suede and nubuck materials. Our suede care category has dedicated products for these delicate materials." },
      { q: "How do shoe trees help?", a: "Shoe trees maintain the shape of your shoes, prevent creasing, and absorb moisture. They are essential for preserving leather and maintaining footwear structure." },
    ],
  },
  {
    category: "Account",
    questions: [
      { q: "Do I need an account to place an order?", a: "No, you can check out as a guest. Creating an account allows you to track orders, save favorites, and speed up future checkouts." },
      { q: "How do I track my order?", a: "Once your order ships, you will receive an email with a tracking number. You can use this to track your package on the carrier's website." },
    ],
  },
];

export function FAQContent() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-display text-dark text-center mb-2">Frequently Asked Questions</h1>
        <p className="text-center text-ink-secondary mb-10">Everything you need to know about our products and services.</p>

        {faqs.map((section) => (
          <div key={section.category} className="mb-8">
            <h2 className="text-lg font-bold font-display text-dark mb-4">{section.category}</h2>
            <div className="space-y-3">
              {section.questions.map((faq) => {
                const key = `${section.category}-${faq.q}`;
                const isOpen = openIndex === key;
                return (
                  <div key={key} className="bg-white rounded-xl border border-border-soft overflow-hidden">
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : key)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left"
                    >
                      <span className="text-sm font-medium text-ink pr-4">{faq.q}</span>
                      <ChevronDown size={18} className={`text-ink-secondary shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}