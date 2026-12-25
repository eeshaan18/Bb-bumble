"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const SPECS = [
  { value: "0g", label: "Added Sugar" },
  { value: "Prebiotic", label: "Dietary Fibre" },
  { value: "250 ml", label: "Sovereign Pour" },
];

function LeftStarRule() {
  return (
    <div aria-hidden="true" className="mt-7 flex items-center gap-3.5">
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-gold-light drop-shadow-[0_0_8px_rgba(234,211,156,0.55)]"
      >
        <path
          d="M12 1L13.9 9.1L22 12L13.9 14.9L12 23L10.1 14.9L2 12L10.1 9.1L12 1Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px w-24 bg-gradient-to-r from-gold-light/85 via-gold/45 to-transparent sm:w-32" />
    </div>
  );
}

export default function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative overflow-hidden bg-[#140207] text-cream lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between"
    >
      {/* MOBILE / TABLET CINEMATIC STAGE — Keeps Both Cans Completely Unobstructed */}
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:hidden">
        <img
          loading="lazy"
          decoding="async"
          src="/brand/manifesto-study.webp"
          alt="The 4 PM Royal Study — BB Bumble Collagen and Clean Energy prebiotic fibre soda cans on gold-embroidered burgundy velvet"
          className="h-full w-full object-cover object-[72%_52%]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#160308] via-[#160308]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140207] via-[#140207]/65 to-transparent" />
      </div>

      {/* DESKTOP FULL-BLEED ARCHITECTURAL STAGE — Fixed Background, Zero Cursor Drift */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <img
          loading="lazy"
          decoding="async"
          src="/brand/manifesto-study.webp"
          alt="The 4 PM Royal Study — BB Bumble Collagen and Clean Energy prebiotic fibre soda cans on gold-embroidered burgundy velvet"
          className="h-full w-full object-cover object-center"
        />

        {/* Directional Left-Only Velvet Scrim — Deepens Wood Paneling for Crisp Type, Leaves Cans & Sunlit Window Untouched */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(16,2,6,0.94) 0%, rgba(20,3,8,0.84) 34%, rgba(20,3,8,0.46) 49%, rgba(20,3,8,0.06) 64%, rgba(20,3,8,0.16) 100%)",
          }}
        />

        {/* Subtle Breathing Golden-Hour Sunbeam from Right Arched Window */}
        <div
          className="animate-sunbeam absolute inset-0"
          style={{
            background:
              "linear-gradient(232deg, rgba(234,211,156,0.14) 0%, rgba(197,160,89,0.05) 26%, transparent 50%)",
          }}
        />

        {/* Deep Velvet Transitions from Hero & Into Crest Gallery */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#160308] via-[#160308]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#140207] via-[#140207]/70 to-transparent" />
      </div>

      {/* Seamless Centred 8-Point Royal Star Seam at Exact Boundary */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center gap-4 px-5 pt-1 sm:px-6"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-gold/55" />
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          className="text-gold-light/85"
        >
          <path
            d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
            fill="currentColor"
          />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/30 to-gold/55" />
      </div>

      {/* MAIN EDITORIAL COPY — Positioned Cleanly Over Left Carved Mahogany Wall */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 pb-16 sm:px-12 lg:px-14 lg:py-20">
        <div className="max-w-xl lg:max-w-[500px] xl:max-w-[540px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
            className="flex items-center gap-3.5"
          >
            <span className="h-px w-6 bg-gold/75 sm:w-7" />
            <p className="font-ui text-[9px] font-medium tracking-[0.28em] text-gold-light/95 uppercase sm:text-[10px] sm:tracking-[0.4em]">
              02  ·  The 4 PM Standard
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            className="mt-5 font-display text-[34px] font-normal leading-[1.04] tracking-[0.01em] text-cream drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[58px]"
          >
            You upgraded everything on your table.{" "}
            <span className="text-gold-foil mt-1.5 block italic font-medium">
              Except your 4 PM pour.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="origin-left"
          >
            <LeftStarRule />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.28 }}
            className="mt-6 font-body text-[15px] leading-[1.85] text-cream/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:text-[16px]"
          >
            Rooted in the unhurried poise of the Sirmour hills,{" "}
            <span className="font-medium text-cream">BB · Bumble</span> replaces
            neon sugar water with crisp prebiotic fibre soda—crafted in two
            sovereign expressions for daily skin radiance and clean, crash-free
            energy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.36 }}
            className="mt-8 grid grid-cols-3 divide-x divide-gold/25 border-y border-gold/25 py-4"
          >
            {SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                className={
                  idx === 0
                    ? "pr-2 sm:pr-5"
                    : idx === 1
                    ? "px-2 sm:px-5"
                    : "pl-2 sm:pl-5"
                }
              >
                <p className="font-display text-lg font-medium tracking-tight text-cream sm:text-[28px]">
                  {spec.value}
                </p>
                <p className="mt-1 font-ui text-[7.5px] font-medium tracking-[0.14em] text-gold-light/85 uppercase sm:text-[9px] sm:tracking-[0.26em]">
                  {spec.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-6 sm:gap-8"
          >
            <a
              href="#lore"
              className="group relative inline-flex items-center justify-center border border-gold/85 bg-[#1B0409]/80 p-[3px] shadow-[0_14px_38px_rgba(0,0,0,0.75)] backdrop-blur-sm transition-all duration-500 hover:border-gold-light"
            >
              <span className="relative inline-flex items-center gap-3 overflow-hidden border border-gold/40 bg-gradient-to-b from-gold-light via-gold to-[#A8823D] px-6 py-3 font-ui text-[9.5px] font-semibold tracking-[0.24em] text-burgundy-deep uppercase transition-colors duration-500 group-hover:text-cream sm:px-7 sm:text-[10px] sm:tracking-[0.3em]">
                <span className="absolute inset-0 translate-y-full bg-burgundy-deep transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
                <span className="relative z-10">Decode The Crest</span>
                <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#collection"
              className="group inline-flex flex-col items-start gap-1.5 font-ui text-[10px] font-medium tracking-[0.26em] text-cream/90 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:text-gold-light sm:tracking-[0.3em]"
            >
              <span>Explore The Two Pours</span>
              <span className="h-px w-full origin-left scale-x-50 bg-gold/80 transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ANCHORED EDITORIAL FOOTER BAR */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-12 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-gold/20 pt-5 sm:flex-row sm:items-center">
          <p className="font-display text-base italic tracking-[0.04em] text-cream/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
            “Not everything royal belongs in a museum.”
          </p>

          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-gold/60" />
            <span className="font-ui text-[8.5px] tracking-[0.24em] text-gold-light/85 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-[9px] sm:tracking-[0.32em]">
              Collagen & Clean Energy  ·  16:00 Hrs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
