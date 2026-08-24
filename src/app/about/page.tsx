import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about SOLEDEPT's mission to provide premium footwear care products to sneaker enthusiasts worldwide.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-dark text-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl font-bold font-display mb-4">
              Our <span className="text-gradient-gold">Mission</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Helping sneaker enthusiasts protect and maintain their footwear collection with premium, thoughtfully curated care products.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose-product">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display text-dark mb-6">The SOLEDEPT Story</h2>
            <p className="text-ink-secondary leading-relaxed mb-4">
              SOLEDEPT was founded with one goal: to make premium footwear care accessible to everyone. What started as a passion project for sneaker enthusiasts has grown into a trusted destination for cleaning, protection, and storage solutions.
            </p>
            <p className="text-ink-secondary leading-relaxed mb-4">
              We carefully select every product in our catalog, testing each one on real footwear. From natural cleaning solutions to ergonomic brushes and smart storage systems, every item meets our strict quality standards.
            </p>
            <p className="text-ink-secondary leading-relaxed mb-4">
              Based in Wilmington, Delaware, we serve customers across the United States. Our commitment to quality, customer service, and competitive pricing has made us a go-to resource for footwear care.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display text-dark text-center mb-12">Our Values</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Quality First", desc: "Every product is tested and approved before it reaches our catalog." },
              { title: "Customer Focused", desc: "Your satisfaction is our priority. 7-day returns and expert support." },
              { title: "Sustainability", desc: "We prefer natural, eco-friendly formulas and minimal packaging." },
            ].map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 border border-border-soft">
                  <h3 className="text-lg font-bold font-display text-dark mb-2">{v.title}</h3>
                  <p className="text-sm text-ink-secondary">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-dark text-white text-center">
        <div className="mx-auto max-w-2xl px-4">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display mb-4">Get in Touch</h2>
            <p className="text-white/70 mb-8">Questions about our products? We are here to help.</p>
            <div className="text-sm text-white/60 space-y-1">
              <p>{siteConfig.company}</p>
              <p>{siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
              <p>{siteConfig.email} | {siteConfig.phone}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}