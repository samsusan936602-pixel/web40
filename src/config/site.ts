import type { ProductCategory, NavLink } from "@/lib/types";

export const siteConfig = {
  name: "SOLEDEPT",
  tagline: "Premium Footwear Care & Organization",
  description:
    "Premium sneaker care, leather conditioning, suede protection, shoe storage, travel solutions, and complete care kits. Keep your footwear collection pristine.",
  email: "support@soledept.com",
  phone: "+1 (800) 555-0199",
  address: {
    line1: "1209 Orange Street",
    line2: "Suite 300",
    city: "Wilmington",
    state: "DE",
    zip: "19801",
    country: "United States",
  },
  company: "Soledept LLC",
  freeShippingThreshold: 75,
  defaultShippingCost: 7.99,
  returnWindowDays: 7,
  warrantyElectronicMonths: 12,
  warrantyNonElectronicDays: 90,
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const productCategories: ProductCategory[] = [
  {
    slug: "sneaker-care",
    name: "Sneaker Care",
    shortName: "Sneaker",
    description: "Keep your sneakers looking fresh with premium cleaning solutions, brushes, and protectors.",
    icon: "Sparkles",
  },
  {
    slug: "leather-care",
    name: "Leather Shoe Care",
    shortName: "Leather",
    description: "Condition, polish, and protect your leather footwear with specialized care products.",
    icon: "Footprints",
  },
  {
    slug: "suede-care",
    name: "Suede Care",
    shortName: "Suede",
    description: "Gentle yet effective cleaners and protectors designed specifically for suede and nubuck.",
    icon: "Brush",
  },
  {
    slug: "shoe-storage",
    name: "Shoe Storage",
    shortName: "Storage",
    description: "Maintain shape and organization with shoe trees, crease protectors, and storage solutions.",
    icon: "Package",
  },
  {
    slug: "travel",
    name: "Travel",
    shortName: "Travel",
    description: "Travel in style with dedicated shoe bags, laundry bags, and on-the-go cleaning essentials.",
    icon: "Plane",
  },
  {
    slug: "care-kits",
    name: "Care Kits",
    shortName: "Kits",
    description: "Complete all-in-one solutions with everything you need to clean, protect, and maintain.",
    icon: "LayoutGrid",
  },
];

export const policyLinks: NavLink[] = [
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Returns Policy", href: "/policies/returns" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Warranty Policy", href: "/policies/warranty" },
  { label: "Cookie Policy", href: "/policies/cookie" },
  { label: "Prop 65 Warning", href: "/policies/prop-65" },
  { label: "Accessibility Statement", href: "/policies/accessibility" },
];

export const footerLinks: NavLink[] = [
  { label: "Do Not Sell My Info", href: "/policies/privacy#do-not-sell" },
  { label: "Prop 65 Warning", href: "/policies/prop-65" },
  { label: "Cookie Policy", href: "/policies/cookie" },
  { label: "Accessibility", href: "/policies/accessibility" },
];