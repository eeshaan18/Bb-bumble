"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FEATURES } from "@/lib/campaign";

interface PourWorld {
  id: "collagen" | "energy";
  numeral: string;
  ritualTag: string;
  title: string;
  accentWord: string;
  ribbon: string;
  description: string;
  serving: string;
  specs: { value: string; label: string }[];
  image: string;
  alt: string;
  theme: "light" | "dark";
}

const WORLDS: PourWorld[] = [
  {
    id: "collagen",
    numeral: "I",
    ritualTag: "Morning Ritual · Champagne Cream",
    title: "Collagen",
    accentWord: "for Healthy Skin",
    ribbon: "Nourishes Gut & Skin Health",
    description:
      "Crisp, zero-sugar prebiotic fibre effervescence paired with skin-supporting collagen—sculpted for luminous, unhurried daily poise.",
    serving: "4°C · 250 ml",
    specs: [
      { value: "Collagen", label: "Skin Radiance" },
      { value: "Prebiotic", label: "Dietary Fibre" },
      { value: "0g", label: "Added Sugar" },
    ],
    image: "/brand/studio-collagen-wide.webp",
    alt: "Chilled BB Bumble Champagne Cream Collagen prebiotic fibre soda can on white travertine stone with clear ice cubes",
    theme: "light",
  },
  {
    id: "energy",
    numeral: "II",
    ritualTag: "4 PM Ritual · Royal Burgundy",
    title: "Clean Energy",
    accentWord: "with Crisp Focus",
    ribbon: "Fuels Gut & Clean Energy",
    description:
      "Measured clean caffeine suspended in zero-sugar prebiotic fibre soda—replacing jittery energy drinks with sharp evening composure.",
    serving: "Ice-Cold · 250 ml",
    specs: [
      { value: "Caffeine", label: "Clean Energy" },
      { value: "Prebiotic", label: "Dietary Fibre" },
      { value: "0g", label: "Added Sugar" },
    ],
    image: "/brand/studio-energy-wide.webp",
    alt: "Chilled BB Bumble Royal Burgundy Caffeine for Energy prebiotic fibre soda can on dark volcanic slate stone with crystal ice",
    theme: "dark",
  },
];

export default function CollectionSection() {
  const [activeId, setActiveId] = useState<"collagen" | "energy" | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const mobileWorld = WORLDS[mobileIdx];

  return (
    <section id="collection" className="relative overflow-hidden bg-[#140207]">
      {/* CLEAN ARCHITECTURAL CHAPTER HEADER (Sits above both photos — never overlaps navbar or cans) */}
      <div className="relative z-20 border-y border-gold/25 bg-[#140207] px-6 pt-20 pb-5 sm:px-12 lg:pt-24 lg:pb-6">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-gold/65" />
          <div className="flex items-center gap-3">
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-gold-light"
            >
              <path
                d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
                fill="currentColor"
              />
            </svg>
            <p className="font-ui text-[9.5px] font-medium tracking-[0.42em] text-gold-light uppercase sm:text-[10px]">
              04  ·  The Two Pours
            </p>
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-gold-light"
            >
              <path
                d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/30 to-gold/65" />
        </div>
      </div>

      {/* ================================================================= */}
      {/* DESKTOP: BALANCED 50/50 EXPANDING DIPTYCH — FULL CANS, ZERO OVERLAP */}
      {/* ================================================================= */}
      <div
        onMouseLeave={() => setActiveId(null)}
        className="relative hidden w-full lg:flex"
      >
        {/* Centre Seam Royal Star Clasp — Anchored at the Photo/Dossier Horizon */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-[clamp(440px,60vh,560px)] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            activeId === "collagen"
              ? "left-[56%]"
              : activeId === "energy"
              ? "left-[44%]"
              : "left-1/2"
          }`}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/80 bg-[#140207] shadow-[0_0_28px_rgba(0,0,0,0.7)]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gold-light"
            >
              <path
                d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        {WORLDS.map((world, idx) => {
          const isLight = world.theme === "light";
          const isExpanded = activeId === world.id;
          const isCompressed = activeId !== null && activeId !== world.id;

          return (
            <div
              key={world.id}
              onMouseEnter={() => setActiveId(world.id)}
              onClick={() =>
                setActiveId((prev) => (prev === world.id ? null : world.id))
              }
              style={{
                flexGrow: isExpanded ? 56 : isCompressed ? 44 : 50,
              }}
              className={`group relative flex basis-0 cursor-pointer flex-col overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isLight
                  ? "bg-[#EFE6D8] text-burgundy"
                  : "bg-[#120206] text-cream"
              } ${idx === 1 ? "border-l border-gold/55" : ""}`}
            >
              {/* UNOBSTRUCTED 3:2 STUDIO PHOTO STAGE (100% Full Can Always Visible) */}
              <div className="relative h-[clamp(440px,60vh,560px)] w-full shrink-0 overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={world.image}
                  alt={world.alt}
                  className={`h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    isExpanded
                      ? "scale-[1.03]"
                      : isCompressed
                      ? "scale-100 opacity-85"
                      : "scale-100"
                  }`}
                />

                {/* Subtle Bottom Transition Edge into Dossier */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 ${
                    isLight
                      ? "bg-gradient-to-t from-[#EFE6D8]/85 to-transparent"
                      : "bg-gradient-to-t from-[#120206]/90 to-transparent"
                  }`}
                />
              </div>

              {/* DEDICATED SOLID EDITORIAL DOSSIER BELOW THE PHOTO */}
              <div
                className={`relative z-20 flex flex-1 flex-col justify-between border-t px-9 pt-7 pb-10 transition-colors duration-500 xl:px-14 ${
                  isLight
                    ? "border-burgundy/15 bg-[#EFE6D8]"
                    : "border-gold/25 bg-[#120206]"
                }`}
              >
                {/* Illuminated Gold Active Accent Beam Along Dossier Top Edge */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -top-px h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-opacity duration-500 ${
                    isExpanded ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div>
                  {/* Eyebrow Metadata Row */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-display text-sm italic ${
                          isLight ? "text-[#8A6326]" : "text-gold-light"
                        }`}
                      >
                        {world.numeral}.
                      </span>
                      <span
                        className={`font-ui text-[9px] font-semibold tracking-[0.3em] uppercase ${
                          isLight ? "text-burgundy/75" : "text-gold-light/90"
                        }`}
                      >
                        {world.ritualTag}
                      </span>
                    </div>

                    <span
                      className={`font-ui text-[8.5px] tracking-[0.26em] uppercase ${
                        isLight ? "text-burgundy/55" : "text-cream/55"
                      }`}
                    >
                      {world.serving}
                    </span>
                  </div>

                  {/* Sculpted Display Headline */}
                  <h2
                    className={`mt-3 font-display text-4xl font-normal leading-[1.05] tracking-[0.005em] xl:text-[46px] ${
                      isLight ? "text-burgundy" : "text-cream"
                    }`}
                  >
                    {world.title}{" "}
                    <span
                      className={`italic font-medium ${
                        isLight ? "text-[#8A6326]" : "text-gold-foil"
                      }`}
                    >
                      {world.accentWord}
                    </span>
                  </h2>

                  {/* Official Can Ribbon Quote */}
                  <p
                    className={`mt-2 font-display text-[17px] italic ${
                      isLight ? "text-burgundy/78" : "text-gold-light/88"
                    }`}
                  >
                    “{world.ribbon}”
                  </p>

                  {/* Concise Tasting Note (Always Visible — Zero Vertical Jump on Hover) */}
                  <p
                    className={`mt-3.5 max-w-lg font-body text-[14.5px] leading-[1.75] ${
                      isLight ? "text-burgundy/80" : "text-cream/78"
                    }`}
                  >
                    {world.description}
                  </p>
                </div>

                {/* Apothecary Spec Strip + Bespoke Luxury Acquisition Trigger */}
                <div
                  className={`mt-7 flex flex-wrap items-center justify-between gap-5 border-t pt-5 ${
                    isLight ? "border-burgundy/15" : "border-gold/20"
                  }`}
                >
                  <div className="flex items-center gap-6 xl:gap-8">
                    {world.specs.map((spec) => (
                      <div key={spec.label}>
                        <p
                          className={`font-display text-xl font-medium leading-none xl:text-2xl ${
                            isLight ? "text-burgundy" : "text-cream"
                          }`}
                        >
                          {spec.value}
                        </p>
                        <p
                          className={`mt-1 font-ui text-[7.5px] font-semibold tracking-[0.22em] uppercase ${
                            isLight ? "text-[#8A6326]" : "text-gold-light/80"
                          }`}
                        >
                          {spec.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#ledger"
                    onClick={(e) => e.stopPropagation()}
                    className={`group/btn relative inline-flex shrink-0 items-center justify-center border p-[3px] transition-all duration-400 ${
                      isLight
                        ? "border-burgundy/75 hover:border-[#8A6326]"
                        : "border-gold/80 hover:border-gold-light"
                    }`}
                  >
                    <span
                      className={`relative inline-flex items-center gap-2.5 overflow-hidden px-5 py-2.5 font-ui text-[9px] font-semibold tracking-[0.28em] uppercase transition-colors duration-400 ${
                        isLight
                          ? "bg-burgundy text-cream group-hover/btn:bg-[#8A6326]"
                          : "bg-gradient-to-b from-gold-light via-gold to-[#A8823D] text-burgundy-deep group-hover/btn:from-burgundy-deep group-hover/btn:to-burgundy-deep group-hover/btn:text-cream"
                      }`}
                    >
                      <span>
                        {FEATURES.enableCheckout
                          ? "Reserve Now"
                          : "Get Early Access"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* MOBILE / TABLET: FULL-CAN 3:2 DAY-VS-DUSK SWITCHER                */}
      {/* ================================================================= */}
      <div
        className={`transition-colors duration-500 lg:hidden ${
          mobileWorld.theme === "light"
            ? "bg-[#EFE6D8] text-burgundy"
            : "bg-[#120206] text-cream"
        }`}
      >
        <div className="px-5 pt-7 pb-5 text-center sm:px-6">
          <div
            className={`mx-auto grid max-w-xs grid-cols-2 border p-1 ${
              mobileWorld.theme === "light"
                ? "border-burgundy/25 bg-burgundy/5"
                : "border-gold/30 bg-[#1B0409]"
            }`}
          >
            {WORLDS.map((w, idx) => (
              <button
                key={`${w.id}-m`}
                type="button"
                onClick={() => setMobileIdx(idx)}
                className={`cursor-pointer px-2 py-2.5 font-ui text-[8.5px] font-semibold tracking-[0.16em] uppercase transition-colors sm:text-[9px] sm:tracking-[0.22em] ${
                  idx === mobileIdx
                    ? mobileWorld.theme === "light"
                      ? "bg-burgundy text-cream"
                      : "bg-gold text-burgundy-deep"
                    : "opacity-65 hover:opacity-100"
                }`}
              >
                {w.numeral}. {w.title}
              </button>
            ))}
          </div>
        </div>

        {/* Exact 3:2 Container — Shows 100% of the Full Can on Mobile */}
        <div className="relative aspect-[3/2] w-full overflow-hidden">
          {WORLDS.map((w, idx) => (
            <motion.img
              loading="lazy"
              decoding="async"
              key={`${w.id}-m-img`}
              src={w.image}
              alt={w.alt}
              initial={false}
              animate={{
                opacity: idx === mobileIdx ? 1 : 0,
                scale: idx === mobileIdx ? 1 : 1.03,
              }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                idx === mobileIdx ? "z-10" : "pointer-events-none z-0"
              }`}
            />
          ))}
        </div>

        <div className="px-5 pt-6 pb-12 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              className={`font-ui text-[8.5px] font-semibold tracking-[0.22em] uppercase sm:tracking-[0.28em] ${
                mobileWorld.theme === "light"
                  ? "text-[#8A6326]"
                  : "text-gold-light"
              }`}
            >
              {mobileWorld.ritualTag}
            </p>
            <span className="font-ui text-[8px] tracking-[0.22em] uppercase opacity-65">
              {mobileWorld.serving}
            </span>
          </div>

          <h2 className="mt-2 font-display text-3xl font-normal leading-tight sm:text-4xl">
            {mobileWorld.title}{" "}
            <span
              className={`italic font-medium ${
                mobileWorld.theme === "light"
                  ? "text-[#8A6326]"
                  : "text-gold-foil"
              }`}
            >
              {mobileWorld.accentWord}
            </span>
          </h2>

          <p className="mt-1.5 font-display text-base italic opacity-85">
            “{mobileWorld.ribbon}”
          </p>

          <p className="mt-3.5 font-body text-sm leading-relaxed opacity-85">
            {mobileWorld.description}
          </p>

          <div className="mt-6 grid grid-cols-3 divide-x border-y border-current/15 py-3.5 divide-current/15">
            {mobileWorld.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={
                  idx === 0
                    ? "pr-2 sm:pr-3"
                    : idx === 1
                    ? "px-2 sm:px-3"
                    : "pl-2 sm:pl-3"
                }
              >
                <p className="font-display text-base font-medium sm:text-lg">
                  {spec.value}
                </p>
                <p className="mt-0.5 font-ui text-[7px] font-semibold tracking-[0.12em] uppercase opacity-75 sm:text-[7.5px] sm:tracking-[0.2em]">
                  {spec.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#ledger"
            className={`mt-6 flex w-full items-center justify-center gap-2.5 border py-3.5 font-ui text-[9.5px] font-semibold tracking-[0.28em] uppercase ${
              mobileWorld.theme === "light"
                ? "border-burgundy bg-burgundy text-cream"
                : "border-gold bg-gold text-burgundy-deep"
            }`}
          >
            <span>
              {FEATURES.enableCheckout ? "Reserve Now" : "Get Early Access"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* SEAMLESS BOTTOM GOLD HAIRLINE INTO SECTION 5 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-px bg-gradient-to-r from-transparent via-gold/75 to-transparent"
      />
    </section>
  );
}
