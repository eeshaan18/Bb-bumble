"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

const LOGO_SRC = "/brand/BB logo 2.webp";
const HORIZONTAL_LOGO_SRC = "/brand/BB logo 4.webp";
const USE_BLACK_BG_BLEND = true;

const HOUSE_LINKS = [
  { num: "01", label: "Home", href: "#top" },
  { num: "02", label: "Our Story", href: "#manifesto" },
  { num: "03", label: "The Royal Crest", href: "#lore" },
  { num: "04", label: "The Two Pours", href: "#collection" },
  { num: "05", label: "Early Access", href: "#ledger" },
];

export default function RoyalFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#0B0104] text-cream">
      {/* FULL-BLEED MOONLIT SIRMOUR PALACE NIGHTFALL BACKDROP */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          loading="lazy"
          decoding="async"
          src="/brand/footer-palace-night.webp"
          alt="Moonlit Sirmour palace roofline overlooking misty Himalayan ridges at nightfall"
          className="h-full w-full object-cover object-bottom opacity-90"
        />

        {/* Seamless Pitch-Burgundy Top Blend Out of Section 5 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,1,4,0.98) 0%, rgba(14,2,6,0.78) 38%, rgba(14,2,6,0.44) 72%, rgba(9,1,3,0.9) 100%)",
          }}
        />

        {/* Subtle Warm Horizon Halo Behind the Centred Crest */}
        <div className="absolute top-16 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.11)_0%,transparent_68%)]" />
      </div>

      {/* TOP ARCHITECTURAL GOLD HAIRLINE & 8-POINT ROYAL STAR */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto flex max-w-7xl items-center justify-center gap-4 px-5 sm:px-12 lg:px-14"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/35 to-gold/70" />
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          className="text-gold-light"
        >
          <path
            d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
            fill="currentColor"
          />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/35 to-gold/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-12 lg:px-14 lg:pt-24">
        {/* 1. MONUMENTAL CENTRED CREST & HOUSE PROVENANCE */}
        <div className="flex flex-col items-center text-center">
          <div className="flex w-full max-w-3xl items-center gap-6 sm:gap-10">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-gold/60" />
            <a
              href="#top"
              aria-label="House of BB Bumble"
              className="group relative shrink-0"
            >
              <img
                loading="lazy"
                decoding="async"
                src={LOGO_SRC}
                alt="BB Bumble Royal Crest"
                className={`h-24 w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-28 ${
                  USE_BLACK_BG_BLEND
                    ? "mix-blend-screen contrast-125 brightness-110"
                    : ""
                }`}
              />
            </a>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/30 to-gold/60" />
          </div>

          <p className="mt-6 font-display text-3xl font-normal tracking-[0.02em] text-cream sm:text-4xl">
            Heritage,{" "}
            <span className="text-gold-foil italic font-medium">Repoured.</span>
          </p>

          <p className="mt-2.5 max-w-md font-display text-base italic leading-relaxed text-cream/72 sm:text-lg">
            Zero-sugar prebiotic fibre soda drawn from the unhurried poise of
            the Sirmour hills.
          </p>

          <p className="mt-4 font-ui text-[8.5px] font-medium tracking-[0.32em] text-gold-light/80 uppercase sm:tracking-[0.4em]">
            Sirmour Heritage  ·  Debuting 2027  ·  250 ml
          </p>
        </div>

        {/* 2. ARCHITECTURAL HORIZONTAL NAVIGATION LEDGER */}
        <nav
          aria-label="Footer House Directory"
          className="mt-14 border-y border-gold/22 py-5"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-12">
            {HOUSE_LINKS.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  className="group inline-flex items-baseline gap-2 transition-colors"
                >
                  <span className="font-display text-xs italic text-gold/65 transition-colors group-hover:text-gold-light">
                    {item.num}.
                  </span>
                  <span className="font-ui text-[9px] font-medium tracking-[0.24em] text-cream/80 uppercase transition-colors group-hover:text-gold-light sm:text-[9.5px] sm:tracking-[0.28em]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. CONCIERGE, ORIGIN & RETURN-TO-TOP RIBBON */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 text-center md:grid-cols-3 md:text-left">
          {/* Left: Private Concierge */}
          <div>
            <p className="font-ui text-[8.5px] font-semibold tracking-[0.34em] text-gold-light/80 uppercase">
              Private Concierge
            </p>
            <div className="mt-2 flex flex-col items-center gap-1 md:items-start">
              <a
                href="mailto:concierge@bbbumble.in"
                className="font-display text-lg text-cream/90 transition-colors hover:text-gold-light sm:text-xl"
              >
                concierge@bbbumble.in
              </a>
              <span className="font-ui text-[8.5px] tracking-[0.26em] text-cream/48 uppercase">
                Sirmour  ·  New Delhi, India
              </span>
            </div>
          </div>

          {/* Center: Minimal Architectural Return-To-Top Medallion */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Return to top of page"
              className="group flex cursor-pointer flex-col items-center gap-2.5 focus:outline-none"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-[#160308]/80 text-gold-light backdrop-blur-sm transition-all duration-400 group-hover:-translate-y-1 group-hover:border-gold group-hover:bg-gold group-hover:text-burgundy-deep">
                <ArrowUp className="h-4 w-4" />
              </span>
              <span className="font-ui text-[8px] font-medium tracking-[0.34em] text-gold-light/75 uppercase transition-colors group-hover:text-cream">
                Ascend
              </span>
            </button>
          </div>

          {/* Right: Social Salon */}
          <div className="md:text-right">
            <p className="font-ui text-[8.5px] font-semibold tracking-[0.34em] text-gold-light/80 uppercase">
              The House Dispatch
            </p>
            <div className="mt-2 flex flex-col items-center gap-1 md:items-end">
              <a
                href="https://www.instagram.com/bb_bumble_"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-display text-lg text-cream/90 transition-colors hover:text-gold-light sm:text-xl"
              >
                <span>Instagram · @bb_bumble_</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="font-ui text-[8.5px] tracking-[0.26em] text-cream/48 uppercase">
                First Release 2027
              </span>
            </div>
          </div>
        </div>

        {/* 4. MONUMENTAL HORIZONTAL HOUSE LOCKUP BLENDED INTO MOONLIT HORIZON */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-6 flex select-none items-center justify-center overflow-hidden sm:mt-4"
        >
          {/* Warm Moonlight Glow Behind the Metallic Lockup */}
          <div className="absolute inset-x-1/4 top-1/2 h-28 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.22)_0%,transparent_72%)] blur-2xl" />

          <img
            loading="lazy"
            decoding="async"
            src={HORIZONTAL_LOGO_SRC}
            alt=""
            className="relative -my-8 w-full max-w-[540px] object-contain opacity-[0.46] brightness-105 contrast-110 drop-shadow-[0_10px_36px_rgba(197,160,89,0.24)] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_48%,rgba(0,0,0,0.78)_74%,rgba(0,0,0,0.32)_96%)] sm:-my-14 sm:max-w-[740px] lg:-my-20 lg:max-w-[920px]"
          />
        </div>

        {/* 5. FINAL COLOPHON — 2027 COPYRIGHT & SHRI KISHORI DESIGN STUDIO CREDIT */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-ui text-[8.5px] tracking-[0.26em] text-cream/55 uppercase">
            © 2027 House of BB · Bumble. All Rights Reserved.
          </p>

          <p className="font-ui text-[8.5px] tracking-[0.26em] text-cream/55 uppercase">
            Crafted by{" "}
            <a
              href="https://skds.in/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gold-light/90 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-cream hover:decoration-gold"
            >
              Shri Kishori Design Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
