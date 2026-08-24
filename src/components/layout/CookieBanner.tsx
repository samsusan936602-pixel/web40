"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const cookieConsentKey = "soledept-cookie-consent";

const getClientCookieConsent = () => localStorage.getItem(cookieConsentKey) === "got-it";
const getServerCookieConsent = () => true;

const subscribeToCookieConsent = (onStoreChange: () => void) => {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === cookieConsentKey) onStoreChange();
  };

  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
};

export function CookieBanner() {
  const [dismissed, setDismissed] = useState(false);
  const hasCookieConsent = useSyncExternalStore(
    subscribeToCookieConsent,
    getClientCookieConsent,
    getServerCookieConsent,
  );
  const show = !dismissed && !hasCookieConsent;

  const handleGotIt = () => {
    localStorage.setItem(cookieConsentKey, "got-it");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-[80] bg-dark text-white px-4 py-4 shadow-2xl"
        >
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/80">
              We use cookies to enhance your browsing experience. By continuing
              to use our site, you agree to our{" "}
              <Link href="/policies/cookie" className="text-gold underline">
                Cookie Policy
              </Link>
              .
            </p>
            <button
              onClick={handleGotIt}
              className="btn-gold text-sm whitespace-nowrap"
            >
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
