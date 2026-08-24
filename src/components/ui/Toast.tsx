"use client";

import { useToastStore } from "@/lib/store";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { toasts, removeToast } = useToastStore();

  return (
    <>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-lg px-4 py-3 shadow-lg min-w-[280px] ${
                toast.type === "success"
                  ? "bg-white border-l-4 border-success"
                  : toast.type === "error"
                  ? "bg-white border-l-4 border-error"
                  : "bg-white border-l-4 border-gold"
              }`}
            >
              {toast.type === "success" && (
                <CheckCircle size={20} className="text-success shrink-0" />
              )}
              {toast.type === "error" && (
                <XCircle size={20} className="text-error shrink-0" />
              )}
              {toast.type === "info" && (
                <Info size={20} className="text-gold shrink-0" />
              )}
              <p className="text-sm text-ink flex-1">{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-ink-secondary hover:text-ink"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
