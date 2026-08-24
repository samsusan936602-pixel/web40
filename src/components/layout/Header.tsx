"use client";

import Link from "next/link";
import { useState, useEffect, useSyncExternalStore } from "react";
import { ShoppingBag, Menu, UserRound, X } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { navLinks, siteConfig } from "@/config/site";
import { classNames } from "@/lib/utils";
import { SearchModal } from "@/components/layout/SearchModal";

const subscribeToCartHydration = (onStoreChange: () => void) =>
  useCartStore.persist.onFinishHydration(onStoreChange);

const getCartHydrationSnapshot = () => useCartStore.persist.hasHydrated();
const getServerCartHydrationSnapshot = () => false;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const totalItems = useCartStore((s) => s.getTotalItems());
  const openCart = useCartStore((s) => s.openCart);
  const isCartHydrated = useSyncExternalStore(
    subscribeToCartHydration,
    getCartHydrationSnapshot,
    getServerCartHydrationSnapshot,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={classNames(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-border-soft"
          : "bg-white border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold tracking-tight font-display text-dark group-hover:text-gold transition-colors">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink hover:text-gold transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-3 pr-3 border-r border-border-soft">
              <Link href="/auth/login" className="text-sm font-medium text-ink hover:text-gold transition-colors">
                Sign in
              </Link>
              <Link href="/auth/register" className="text-sm font-medium text-ink hover:text-gold transition-colors">
                Create account
              </Link>
            </div>
            <SearchModal />
            <button
              onClick={openCart}
              aria-label="Open cart"
              className="relative p-2 text-ink hover:text-gold transition-colors"
            >
              <ShoppingBag size={22} />
              {isCartHydrated && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-scale-in">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="md:hidden p-2 text-ink"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden bg-white border-t border-border-soft animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-ink hover:text-gold py-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-border-soft space-y-2">
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-ink hover:text-gold py-2"
              >
                <UserRound size={16} />
                Sign in
              </Link>
              <Link
                href="/auth/register"
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-ink hover:text-gold py-2"
              >
                Create account
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
