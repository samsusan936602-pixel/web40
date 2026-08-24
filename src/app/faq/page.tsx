import { FAQContent } from "@/components/faq/FAQContent";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about SOLEDEPT products, shipping, returns, and footwear care.",
};

const faqs = [
  { q: "How long does order processing take?", a: "Orders are processed within 1-2 business days. You will receive a confirmation email with tracking information once your order ships." },
  { q: "What are your shipping rates?", a: `Shipping is FREE on all orders over $${siteConfig.freeShippingThreshold}. For orders under $${siteConfig.freeShippingThreshold}, standard shipping is $${siteConfig.defaultShippingCost}.` },
  { q: "Do you ship internationally?", a: "Currently, we only ship within the United States. We are working on expanding to international destinations." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3-7 business days after processing. Expedited shipping options are available at checkout." },
  { q: "What is your return policy?", a: `We offer a ${siteConfig.returnWindowDays}-day return window from the date of delivery. Items must be unused and in original packaging.` },
  { q: "How do I start a return?", a: "Contact our support team at " + siteConfig.email + " with your order number. We will provide a return authorization and instructions." },
  { q: "When will I receive my refund?", a: "Refunds are processed within 5-7 business days after we receive the returned item. The refund will be issued to your original payment method." },
  { q: "Are there items that cannot be returned?", a: "Final sale items, opened cleaning solutions, and used products cannot be returned for hygiene and safety reasons." },
  { q: "Are your cleaning solutions safe for all materials?", a: "Our cleaning solutions are formulated to be safe on most materials including leather, mesh, knit, canvas, and rubber. Always test on a small inconspicuous area first." },
  { q: "How often should I clean my sneakers?", a: "For regular wear, we recommend cleaning every 2-3 weeks. For collection pieces, a gentle dusting and conditioning every month is ideal." },
  { q: "Can I use sneaker cleaning products on suede?", a: "Use only suede-specific products on suede and nubuck materials. Our suede care category has dedicated products for these delicate materials." },
  { q: "How do shoe trees help?", a: "Shoe trees maintain the shape of your shoes, prevent creasing, and absorb moisture. They are essential for preserving leather and maintaining footwear structure." },
  { q: "Do I need an account to place an order?", a: "No, you can check out as a guest. Creating an account allows you to track orders, save favorites, and speed up future checkouts." },
  { q: "How do I track my order?", a: "Once your order ships, you will receive an email with a tracking number. You can use this to track your package on the carrier's website." },
];

export default function FAQPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <FAQContent />
    </>
  );
}