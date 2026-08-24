"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Check } from "lucide-react";
import { useToastStore } from "@/lib/store";

export function RegisterForm() {
  const [form, setForm] = useState({ firstName: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const addToast = useToastStore((s) => s.addToast);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.firstName) errs.firstName = "First name is required";
    if (!form.email) errs.email = "Email is required";
    if (!form.password) errs.password = "Password is required";
    if (form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Backend API endpoint: POST /api/auth/register
    addToast("Registration functionality will be available once the backend is connected.", "info");
  };

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl p-8 border border-border-soft shadow-sm">
          <h1 className="text-2xl font-bold font-display text-dark text-center mb-2">Create Account</h1>
          <p className="text-sm text-ink-secondary text-center mb-8">Join the SOLEDEPT community</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${errors.firstName ? "border-error" : "border-border-soft"} focus:outline-none focus:ring-2 focus:ring-gold/50`}
                  placeholder="John Doe"
                />
              </div>
              {errors.firstName && <p className="text-xs text-error mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${errors.email ? "border-error" : "border-border-soft"} focus:outline-none focus:ring-2 focus:ring-gold/50`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${errors.password ? "border-error" : "border-border-soft"} focus:outline-none focus:ring-2 focus:ring-gold/50`}
                  placeholder="At least 8 characters"
                />
              </div>
              {errors.password && <p className="text-xs text-error mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Confirm Password</label>
              <div className="relative">
                <Check size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${errors.confirmPassword ? "border-error" : "border-border-soft"} focus:outline-none focus:ring-2 focus:ring-gold/50`}
                  placeholder="Re-enter password"
                />
              </div>
              {errors.confirmPassword && <p className="text-xs text-error mt-1">{errors.confirmPassword}</p>}
            </div>
            <button type="submit" className="btn-primary w-full">
              Create Account
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-sm text-center text-ink-secondary mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-gold hover:text-gold-dark font-medium">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
