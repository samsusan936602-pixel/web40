"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useToastStore } from "@/lib/store";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend API endpoint: POST /api/auth/login
    addToast("Login functionality will be available once the backend is connected.", "info");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl p-8 border border-border-soft shadow-sm">
          <h1 className="text-2xl font-bold font-display text-dark text-center mb-2">Welcome Back</h1>
          <p className="text-sm text-ink-secondary text-center mb-8">Log in to your SOLEDEPT account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-ink mb-1 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-soft focus:outline-none focus:ring-2 focus:ring-gold/50"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-secondary">
                <input type="checkbox" className="rounded border-border-soft" />
                Remember me
              </label>
              <Link href="/auth/login" className="text-gold hover:text-gold-dark">Forgot password?</Link>
            </div>
            <button type="submit" className="btn-primary w-full">
              Log In
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-sm text-center text-ink-secondary mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="text-gold hover:text-gold-dark font-medium">Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
