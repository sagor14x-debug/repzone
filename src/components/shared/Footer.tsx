import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0d0f0e] text-[#6f7873]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">
        {/* Left side: Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          aria-label="FitLog Home"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-[#a3e635]"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="2" y="8" width="3" height="8" rx="1" />
            <rect x="5" y="6" width="2.5" height="12" rx="1" />
            <rect x="7.5" y="10.5" width="9" height="3" rx="0.75" />
            <rect x="16.5" y="6" width="2.5" height="12" rx="1" />
            <rect x="19" y="8" width="3" height="8" rx="1" />
          </svg>
          <span className="font-sans text-base font-black tracking-[0.14em] uppercase">
            FITLOG
          </span>
        </Link>

        {/* Right side: Copyright & Tagline */}
        <p className="text-center text-xs tracking-wide sm:text-right">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
