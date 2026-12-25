"use client";

import { motion } from "motion/react";
import { FEATURES } from "@/lib/campaign";

/** Signature 8-Point Royal Star Ornament matching the BB Bumble poster suite */
function RoyalStarDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-5 flex items-center justify-center gap-3.5"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/80 sm:w-16" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className="text-gold-light drop-shadow-[0_0_10px_rgba(234,211,156,0.65)]"
      >
        <path
          d="M12 1L13.9 9.1L22 12L13.9 14.9L12 23L10.1 14.9L2 12L10.1 9.1L12 1Z"
          fill="currentColor"
        />
        <path
          d="M12 5.2L13.3 10.7L18.8 12L13.3 13.3L12 18.8L10.7 13.3L5.2 12L10.7 10.7L12 5.2Z"
          fill="#F6E7C1"
          transform="rotate(45 12 12)"
          opacity="0.78"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/80 sm:w-16" />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-burgundy-deep px-5 pt-24 pb-6 text-center sm:px-6 sm:pt-28 sm:pb-8"
    >
      {/* LAYER 1: Fixed Full-Bleed Sirmour Palace Terrace (Zero cursor movement) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/brand/palace-hero.webp"
          alt="Royal Himalayan Sirmour Palace Terrace at Golden Hour"
          className="h-full w-full object-cover object-center"
        />

        {/* Subtle Breathing Golden-Hour Sunbeam aligned with Upper-Right Rays */}
        <div
          className="animate-sunbeam absolute inset-0"
          style={{
            background:
              "linear-gradient(128deg, transparent 42%, rgba(234,211,156,0.16) 64%, rgba(197,160,89,0.06) 76%, transparent 92%)",
          }}
        />

        {/* Sculpted Editorial Vignette for Crisp Typography Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 50% at 50% 28%, rgba(20,2,7,0.72) 0%, rgba(20,2,7,0.28) 60%, rgba(16,2,6,0.6) 100%)",
          }}
        />

        {/* Smooth Dark Velvet Blend at Base */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#160308] via-[#160308]/60 to-transparent" />
      </div>

      {/* LAYER 2: Upper-Third Editorial Title Block */}
      <div className="relative z-10 mx-auto mt-1 flex max-w-3xl flex-col items-center sm:mt-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-ui text-[9px] font-medium tracking-[0.32em] text-gold-light/95 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[10px] sm:tracking-[0.42em]"
        >
          Provenance of the Hills
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
          className="mt-3 font-display text-[42px] font-normal leading-[0.98] tracking-[0.04em] drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] sm:text-6xl md:text-[76px] lg:text-[84px]"
        >
          <span className="text-cream">HERITAGE, </span>
          <span className="text-gold-foil italic font-medium">Repoured.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-3.5 max-w-md font-display text-lg italic leading-snug tracking-[0.03em] text-cream drop-shadow-[0_2px_18px_rgba(0,0,0,1)] sm:text-[21px]"
        >
          Born in the Sirmour hills. Crafted for today's 4 PM ritual.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.62 }}
        >
          <RoyalStarDivider />
        </motion.div>

        {/* Bespoke Architectural Luxury Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-7 flex flex-col items-center gap-5 sm:flex-row sm:gap-8"
        >
          <a
            href={FEATURES.showLedger ? "#ledger" : "#lore"}
            className="group relative inline-flex items-center justify-center border border-gold/85 bg-[#1B0409]/80 p-[3px] shadow-[0_14px_38px_rgba(0,0,0,0.75)] backdrop-blur-sm transition-all duration-500 hover:border-gold-light"
          >
            <span className="relative overflow-hidden border border-gold/40 bg-gradient-to-b from-gold-light via-gold to-[#A8823D] px-6 py-3 font-ui text-[9.5px] font-semibold tracking-[0.24em] text-burgundy-deep uppercase transition-colors duration-500 group-hover:text-cream sm:px-9 sm:text-[10px] sm:tracking-[0.32em]">
              <span className="absolute inset-0 translate-y-full bg-burgundy-deep transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
              <span className="relative z-10">
                {FEATURES.showLedger
                  ? "Claim Your Royal Seal"
                  : "Decode The Crest"}
              </span>
            </span>
          </a>

          <a
            href="#manifesto"
            className="group inline-flex flex-col items-center gap-1.5 font-ui text-[10px] font-medium tracking-[0.26em] text-cream/95 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,1)] transition-colors duration-300 hover:text-gold-light sm:tracking-[0.3em]"
          >
            <span>Read The Manifesto</span>
            <span className="h-px w-full origin-left scale-x-50 bg-gold/80 transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </a>
        </motion.div>
      </div>

      {/* LAYER 3: Anchored Editorial Balustrade Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.95 }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-4 px-2 sm:grid-cols-3 sm:px-6"
      >
        <div className="hidden items-center gap-3 text-left sm:flex">
          <span className="h-px w-6 bg-gold/60" />
          <span className="font-ui text-[9px] tracking-[0.32em] text-cream/75 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            Zero Sugar · Prebiotic Fibre
          </span>
        </div>

        <a
          href="#manifesto"
          aria-label="Scroll to Manifesto"
          className="group mx-auto flex flex-col items-center gap-2.5"
        >
          <span className="font-ui text-[8.5px] tracking-[0.36em] text-gold-light/85 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] transition-colors group-hover:text-cream">
            Scroll
          </span>
          <span className="relative h-9 w-px overflow-hidden bg-gold/30">
            <span className="animate-scroll-bead absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-gold-light to-transparent" />
          </span>
        </a>

        <div className="hidden items-center justify-end gap-3 text-right sm:flex">
          <span className="font-ui text-[9px] tracking-[0.32em] text-gold-light/85 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            Sirmour Heritage · Est. in the Hills
          </span>
          <span className="h-px w-6 bg-gold/60" />
        </div>
      </motion.div>
    </section>
  );
}
