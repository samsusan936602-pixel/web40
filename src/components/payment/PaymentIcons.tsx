const paymentIconClass = "h-8 w-12 rounded-lg ring-1 ring-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5";

export function PaymentIcons() {
  return (
    <div className="flex items-center gap-2.5 flex-wrap" aria-label="Accepted payment methods">
      {/* Visa */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="Visa">
        <rect width="48" height="32" rx="4" fill="#fff" />
        <path d="M20.5 22.5h-3l1.9-12h3l-1.9 12z" fill="#1A1F71" />
        <path d="M31.5 10.8c-.6-.2-1.5-.4-2.7-.4-3 0-5 1.5-5 3.7 0 1.6 1.5 2.5 2.6 3 1.1.5 1.5.8 1.5 1.3 0 .7-.9 1-1.7 1-1.1 0-1.7-.2-2.6-.5l-.4-.2-.4 2.4c.6.3 1.8.5 3 .5 3.2 0 5.1-1.5 5.1-3.8 0-1.3-.8-2.2-2.6-3-1-.5-1.6-.8-1.6-1.3 0-.4.5-.9 1.6-.9.9 0 1.6.2 2.1.4l.3.1.4-2.3z" fill="#1A1F71" />
        <path d="M36 10.5h-2.3c-.7 0-1.3.2-1.6.9l-4.4 11.1h3.1l.6-1.7h3.8l.4 1.7h2.7L36 10.5zm-3.7 7.5l1.2-3.3.7 3.3h-1.9z" fill="#1A1F71" />
        <path d="M14.5 10.5l-2.8 8.2-.3-1.6c-.5-1.7-2-3.5-3.7-4.4l2.6 9.8h3.1l4.6-12h-3.5z" fill="#1A1F71" />
        <path d="M8.2 10.5H3.5l-.1.2c3.7.9 6.1 3.1 7.1 5.7l-1-5c-.2-.7-.7-.9-1.3-.9z" fill="#F7B600" />
      </svg>

      {/* Mastercard */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="Mastercard">
        <rect width="48" height="32" rx="4" fill="#fff" />
        <circle cx="19" cy="16" r="8" fill="#EB001B" />
        <circle cx="29" cy="16" r="8" fill="#F79E1B" />
        <path d="M24 10.2c1.8 1.4 3 3.6 3 5.8s-1.2 4.4-3 5.8c-1.8-1.4-3-3.6-3-5.8s1.2-4.4 3-5.8z" fill="#FF5F00" />
      </svg>

      {/* Amex */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="American Express">
        <rect width="48" height="32" rx="4" fill="#1F72CD" />
        <text x="24" y="20" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="700" fontFamily="Arial">AMEX</text>
      </svg>

      {/* PayPal */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="PayPal">
        <rect width="48" height="32" rx="4" fill="#fff" />
        <path d="M14 10h6.5c2.8 0 4.5 1.3 4.5 4 0 3-2.2 4.5-5 4.5h-2l-.8 4H15L14 10z" fill="#003087" />
        <path d="M16.5 12.5l-1 5.5h2.8c1.8 0 3-1 3-3 0-1.5-1-2.5-2.5-2.5h-2.3z" fill="#fff" />
        <path d="M24 10h3.5c2.8 0 4.5 1.3 4.5 4 0 3-2.2 4.5-5 4.5h-2l-.8 4H25L24 10z" fill="#009CDE" />
        <path d="M26.5 12.5l-1 5.5h2.8c1.8 0 3-1 3-3 0-1.5-1-2.5-2.5-2.5h-2.3z" fill="#fff" />
      </svg>

      {/* Apple Pay */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="Apple Pay">
        <rect width="48" height="32" rx="4" fill="#000" />
        <path d="M16 13.5c0 .8-.3 1.5-.9 2-.6.5-1.3.7-2 .7-.1-.7.3-1.5.8-2 .6-.5 1.4-.8 2.1-.7zm1.5 6.5c0-.1 0-.2-.1-.3-.4-1-.8-1.9-.8-2.9 0-1.2.7-2.2 1.5-3-.4-.5-.6-1.1-.6-1.7 0-.6.2-1.1.5-1.6.3-.5.8-.8 1.4-.8.5 0 1 .2 1.4.6.4.4.6.9.6 1.5 0 .5-.2 1-.5 1.4-.3.4-.7.7-1.1.9l.8 1.2c.5-.3 1-.7 1.4-1.2.4-.5.6-1.1.6-1.8 0-1-.4-1.8-1.1-2.5-.7-.7-1.6-1-2.6-1-1 0-1.9.4-2.6 1.1-.7.7-1.1 1.6-1.1 2.6 0 .7.2 1.4.6 2 .4.6 1 1 1.7 1.3l-.4.6c-.7-.3-1.3-.8-1.8-1.4-.5-.6-.7-1.4-.7-2.2-.6.5-1 1.3-1 2.2 0 1 .3 1.9.9 2.6.6.7 1.4 1.2 2.3 1.4l-.3.4z" fill="#fff" />
        <text x="30" y="20" fill="#fff" fontSize="9" fontWeight="600" fontFamily="Arial">Pay</text>
      </svg>

      {/* Google Pay */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="Google Pay">
        <rect width="48" height="32" rx="4" fill="#fff" />
        <path d="M14 16c0-.5.1-1 .3-1.4.2-.5.5-.9.9-1.2.4-.3.8-.6 1.3-.7.5-.1 1-.1 1.5 0 .5.1.9.4 1.3.7l-.7.7c-.3-.2-.6-.4-.9-.4-.3-.1-.7 0-1 .1-.3.1-.6.3-.8.6-.2.3-.4.6-.4 1-.1.3-.1.7 0 1 .1.3.2.7.4 1 .2.3.5.5.8.6.3.1.7.1 1 .1.3-.1.6-.2.9-.4l.7.7c-.4.3-.8.5-1.3.7-.5.1-1 .1-1.5 0-.5-.1-1-.4-1.3-.7-.4-.3-.7-.8-.9-1.2-.2-.5-.3-1-.3-1.5z" fill="#4285F4" />
        <text x="22" y="19" fill="#5F6368" fontSize="8" fontWeight="600" fontFamily="Arial">Pay</text>
      </svg>

      {/* Discover */}
      <svg className={paymentIconClass} viewBox="0 0 48 32" role="img" aria-label="Discover">
        <rect width="48" height="32" rx="4" fill="#fff" />
        <circle cx="14" cy="16" r="5" fill="#FF6000" opacity="0.9" />
        <text x="28" y="19" fill="#1A1A1A" fontSize="5" fontWeight="700" fontFamily="Arial">DISCOVER</text>
      </svg>
    </div>
  );
}
