"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";
import { useToastStore } from "@/lib/store";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    addToast("Successfully subscribed to our newsletter!", "success");
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-20 bg-surface-alt">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex w-14 h-14 rounded-full bg-gold/10 items-center justify-center mb-6">
            <Mail size={24} className="text-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-dark mb-3">
            Join the SOLEDEPT Community
          </h2>
          <p className="text-ink-secondary mb-8 max-w-xl mx-auto">
            Subscribe for exclusive deals, new product launches, and expert footwear
            care tips delivered straight to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg border border-border-soft bg-white text-ink placeholder:text-ink-secondary focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
            <button type="submit" className="btn-gold whitespace-nowrap">
              {submitted ? (
                <>
                  <CheckCircle size={18} />
                  Subscribed!
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
          <p className="text-xs text-ink-secondary mt-4">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
