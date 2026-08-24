import type { Metadata } from "next";
import { Familjen_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "SOLEDEPT — Premium Footwear Care & Organization",
    template: "%s | SOLEDEPT",
  },
  description:
    "Premium sneaker care, leather conditioning, suede protection, shoe storage, travel solutions, and complete care kits. Keep your footwear collection pristine.",
  keywords: [
    "sneaker care",
    "shoe care",
    "leather care",
    "suede care",
    "shoe storage",
    "shoe travel bag",
    "shoe care kit",
    "sneaker cleaning",
  ],
  openGraph: {
    title: "SOLEDEPT — Premium Footwear Care & Organization",
    description:
      "Premium sneaker care, leather conditioning, suede protection, shoe storage, travel solutions, and complete care kits.",
    type: "website",
    siteName: "SOLEDEPT",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOLEDEPT — Premium Footwear Care & Organization",
    description:
      "Premium sneaker care, leather conditioning, suede protection, shoe storage, travel solutions, and complete care kits.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}