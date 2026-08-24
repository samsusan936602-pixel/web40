import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the SOLEDEPT team. We are here to help with any questions about our products or your order.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-display text-dark text-center mb-2">Contact Us</h1>
        <p className="text-center text-ink-secondary mb-8">We typically respond within 24 hours.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 border border-border-soft">
            <h2 className="text-lg font-bold font-display text-dark mb-4">Contact Information</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-ink-secondary">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="text-gold hover:text-gold-dark">{siteConfig.email}</a>
              </div>
              <div>
                <p className="text-ink-secondary">Phone</p>
                <a href={`tel:${siteConfig.phone}`} className="text-gold hover:text-gold-dark">{siteConfig.phone}</a>
              </div>
              <div>
                <p className="text-ink-secondary">Address</p>
                <p className="text-ink">{siteConfig.company}</p>
                <p className="text-ink">{siteConfig.address.line1}, {siteConfig.address.line2}</p>
                <p className="text-ink">{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
                <p className="text-ink">{siteConfig.address.country}</p>
              </div>
              <div>
                <p className="text-ink-secondary">Hours</p>
                <p className="text-ink">Monday - Friday: 9AM - 5PM EST</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}