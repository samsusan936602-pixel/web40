"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useToastStore } from "@/lib/store";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend API endpoint: POST /api/contact
    addToast("Your message has been sent. We will respond within 24 hours.", "success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-6 border border-border-soft space-y-4"
    >
      <h2 className="text-lg font-bold font-display text-dark">Send a Message</h2>
      <div>
        <label className="text-sm font-medium text-ink mb-1 block">Name *</label>
        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
      </div>
      <div>
        <label className="text-sm font-medium text-ink mb-1 block">Email *</label>
        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
      </div>
      <div>
        <label className="text-sm font-medium text-ink mb-1 block">Subject *</label>
        <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50" />
      </div>
      <div>
        <label className="text-sm font-medium text-ink mb-1 block">Message *</label>
        <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full">Send Message</button>
    </motion.form>
  );
}