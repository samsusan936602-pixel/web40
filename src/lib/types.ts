export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  available: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  featured?: boolean;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface NavLink {
  label: string;
  href: string;
}