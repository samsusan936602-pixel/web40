import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export function PolicyLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-dark text-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-display">{title}</h1>
          <p className="mt-2 text-white/50 text-sm">Last updated: January 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose-product max-w-none">
          {children}
        </div>
        <div className="mt-12 pt-8 border-t border-border-soft text-sm text-ink-secondary">
          <p className="font-semibold text-ink">{siteConfig.company}</p>
          <p>{siteConfig.address.line1}, {siteConfig.address.line2}</p>
          <p>{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}, {siteConfig.address.country}</p>
          <p>Email: <a href={`mailto:${siteConfig.email}`} className="text-gold">{siteConfig.email}</a></p>
          <p>Phone: <a href={`tel:${siteConfig.phone}`} className="text-gold">{siteConfig.phone}</a></p>
        </div>
      </div>
    </div>
  );
}
