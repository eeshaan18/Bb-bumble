"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Emblem {
  id: string;
  numeral: string;
  tabLabel: string;
  titlePrefix: string;
  titleAccent: string;
  trait: string;
  story: string;
  craftNote: string;
  image: string;
  alt: string;
  mobileFocus: string;
}

const EMBLEMS: Emblem[] = [
  {
    id: "stag",
    numeral: "I",
    tabLabel: "The Stag",
    titlePrefix: "The Crowned",
    titleAccent: "Stag.",
    trait: "Mountain Clarity · Inner Calm",
    story:
      "Crowning the apex of the House crest, the Himalayan stag watches from high elevation—alert yet completely unhurried. Drawn from the stillness of Sirmour, it stands for a mind free of afternoon clutter.",
    craftNote: "Clean, composed clarity with zero sugar spikes or crash.",
    image: "/brand/crest-hall-stag.webp",
    alt: "Sculpted antique gold stag on embroidered burgundy velvet against sunlit Himalayan peaks",
    mobileFocus: "object-[76%_50%]",
  },
  {
    id: "lions",
    numeral: "II",
    tabLabel: "Twin Lions",
    titlePrefix: "The Twin",
    titleAccent: "Lions.",
    trait: "Strength in Unity · Elegance in Balance",
    story:
      "Standing in mirrored symmetry on either flank of the royal shield, the Twin Lions guard the poise between indulgence and discipline—reflecting our two sovereign pours: Collagen Radiance and Clean Energy.",
    craftNote: "Two distinct daily rituals, one zero-sugar prebiotic standard.",
    image: "/brand/crest-hall-lions.webp",
    alt: "Twin sculpted antique gold heraldic lions facing each other inside a sunlit sandstone palace arch",
    mobileFocus: "object-[72%_52%]",
  },
  {
    id: "stars",
    numeral: "III",
    tabLabel: "Six Stars",
    titlePrefix: "The Six Royal",
    titleAccent: "Stars.",
    trait: "The Sirmour Constellation · Marks of Craft",
    story:
      "Inlaid within the jagged golden starburst at the heart of the crimson shield, six eight-pointed stars honour Sirmour's royal lineage and anchor the six non-negotiable pillars sealed inside every can.",
    craftNote: "Purity, prebiotic fibre, zero sugar, botanical depth, poise, and craft.",
    image: "/brand/crest-hall-stars.webp",
    alt: "Sculpted deep royal burgundy and antique gold heraldic shield inlaid with six eight-pointed royal stars",
    mobileFocus: "object-[74%_50%]",
  },
  {
    id: "bee",
    numeral: "IV",
    tabLabel: "Golden Bee",
    titlePrefix: "The Golden",
    titleAccent: "Bee.",
    trait: "Nature's Alchemy · Quiet Precision",
    story:
      "Suspended directly beneath the shield inside an heirloom oval medallion, the Golden Bee is the soul of BB · Bumble—turning wild mountain botanicals and prebiotic fibre into crisp, luminous effervescence.",
    craftNote: "Prebiotic dietary fibre crafted to nourish gut and skin from within.",
    image: "/brand/crest-hall-bee.webp",
    alt: "Sculpted antique gold oval honeybee medallion resting on travertine and embroidered velvet with white wildflowers",
    mobileFocus: "object-[76%_50%]",
  },
];

function LeftStarRule() {
  return (
    <div aria-hidden="true" className="mt-6 flex items-center gap-3.5">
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

export default function CrestLoreSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = EMBLEMS[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? EMBLEMS.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === EMBLEMS.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="lore"
      className="relative overflow-hidden bg-[#140207] text-cream lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between"
    >
      {/* MOBILE / TABLET FULL-WIDTH SCULPTURE STAGE (Zero overlap on artwork) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:hidden">
        {EMBLEMS.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <motion.img
              loading="lazy"
              decoding="async"
              key={`${item.id}-mobile`}
              src={item.image}
              alt={item.alt}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.04,
              }}
              transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
              className={`absolute inset-0 h-full w-full object-cover will-change-transform ${item.mobileFocus} ${
                isCurrent ? "z-10" : "pointer-events-none z-0"
              }`}
            />
          );
        })}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-[#140207] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#140207] via-[#140207]/65 to-transparent" />
      </div>

      {/* DESKTOP FULL-BLEED WIDESCREEN PALACE CHAMBERS (Preloaded Zero-Flicker Crossfade) */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        {EMBLEMS.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <motion.img
              loading="lazy"
              decoding="async"
              key={`${item.id}-desktop`}
              src={item.image}
              alt={item.alt}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.035,
              }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className={`absolute inset-0 h-full w-full object-cover object-center will-change-transform ${
                isCurrent ? "z-10" : "z-0"
              }`}
            />
          );
        })}

        {/* Directional Left-Only Velvet Scrim — Keeps Typography Razor-Sharp, Leaves Sculptures Bright */}
        <div
          className="absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(96deg, rgba(16,2,6,0.95) 0%, rgba(20,3,8,0.85) 33%, rgba(20,3,8,0.44) 48%, rgba(20,3,8,0.05) 63%, rgba(20,3,8,0.18) 100%)",
          }}
        />

        {/* Subtle Breathing Golden-Hour Sunbeam from Right */}
        <div
          className="animate-sunbeam absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(232deg, rgba(234,211,156,0.13) 0%, rgba(197,160,89,0.04) 28%, transparent 52%)",
          }}
        />

        {/* Seamless Velvet Edge Blends from Section 2 & Into Section 4 */}
        <div className="absolute inset-x-0 top-0 z-20 h-44 bg-gradient-to-b from-[#140207] via-[#140207]/72 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#140207] via-[#140207]/78 to-transparent" />
      </div>

      {/* SEAMLESS 8-POINT ROYAL STAR SEAM BETWEEN SECTION 2 & SECTION 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 mx-auto flex w-full max-w-6xl items-center justify-center gap-4 px-5 pt-1 sm:px-6"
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

      {/* MAIN EDITORIAL CHAMBER STAGE — Floats Cleanly Over Shadowed Left Palace Wall */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pt-6 pb-10 sm:px-12 lg:px-14 lg:pt-24 lg:pb-12">
        {/* Mobile Quick Emblem Switcher directly below sculpture */}
        <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
          {EMBLEMS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={`${item.id}-m-tab`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer border px-2.5 py-2.5 text-center transition-all duration-300 ${
                  isCurrent
                    ? "border-gold bg-gold/15 text-gold-light"
                    : "border-gold/20 bg-[#180308]/80 text-cream/60 hover:border-gold/50 hover:text-cream"
                }`}
              >
                <span className="block font-display text-sm italic">
                  {item.numeral}
                </span>
                <span className="mt-0.5 block font-ui text-[8px] tracking-[0.16em] uppercase sm:tracking-[0.2em]">
                  {item.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative max-w-xl lg:max-w-[500px] xl:max-w-[530px]">
          {/* Section Archival Header + Live Emblem Counter */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
            <div className="flex items-center gap-3">
              <span className="h-px w-5 bg-gold/75 sm:w-7" />
              <p className="font-ui text-[9px] font-medium tracking-[0.26em] text-gold-light/95 uppercase sm:text-[10px] sm:tracking-[0.4em]">
                03  ·  Decode The Crest
              </p>
            </div>
            <span className="font-ui text-[8.5px] tracking-[0.22em] text-cream/55 uppercase sm:text-[9px] sm:tracking-[0.32em]">
              Emblem {active.numeral} / IV
            </span>
          </div>

          {/* Animated Emblem Narrative (Fixed min-height prevents any vertical jump) */}
          <div className="relative mt-6 min-h-[300px] sm:min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                className="relative"
              >
                {/* Monumental Whisper-Etched Roman Numeral Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-9 -left-2 select-none font-display text-[110px] leading-none italic text-gold/[0.08] sm:-top-10 sm:-left-3 sm:text-[156px]"
                >
                  {active.numeral}
                </span>

                {/* Sculpted Two-Line Display Headline */}
                <h2 className="relative font-display text-[36px] font-normal leading-[1.03] tracking-[0.01em] text-cream drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-[62px]">
                  <span className="block">{active.titlePrefix}</span>
                  <span className="text-gold-foil mt-1 block italic font-medium">
                    {active.titleAccent}
                  </span>
                </h2>

                {/* Refined Heraldic Trait */}
                <p className="relative mt-4 font-ui text-[9px] font-medium tracking-[0.22em] text-gold-light/90 uppercase sm:text-[10px] sm:tracking-[0.32em]">
                  {active.trait}
                </p>

                <LeftStarRule />

                {/* Concise Poetic Heritage Lore */}
                <p className="relative mt-6 font-body text-[15px] leading-[1.85] text-cream/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-[16px]">
                  {active.story}
                </p>

                {/* Whisper-Clean Craft Parallel (Zero heavy card box) */}
                <div className="relative mt-7 border-l border-gold/65 pl-4">
                  <p className="font-ui text-[8.5px] font-semibold tracking-[0.32em] text-gold-light/90 uppercase">
                    In Every Pour
                  </p>
                  <p className="mt-1 font-display text-lg italic text-cream/95 sm:text-[19px]">
                    {active.craftNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ARCHITECTURAL EXHIBITION BAR — Anchored Seamlessly Along Palace Floor */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-12 lg:px-14 lg:pb-10">
        <div className="border-t border-gold/20 pt-0">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:justify-between lg:gap-10">
            {/* Desktop Horizontal Four-Emblem Selector with Gliding Gold Beam */}
            <div
              role="tablist"
              aria-label="Royal Crest Emblems"
              className="hidden flex-1 grid-cols-4 lg:grid"
            >
              {EMBLEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`${item.id}-d-tab`}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative cursor-pointer pt-5 pb-2 pr-5 text-left transition-colors duration-300 focus:outline-none ${
                      idx > 0 ? "border-l border-gold/15 pl-5" : ""
                    }`}
                  >
                    {/* Gliding Antique-Gold Top Beam */}
                    {isActive && (
                      <motion.span
                        layoutId="active-crest-beam"
                        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                        className="absolute inset-x-0 -top-px h-[2px] bg-gradient-to-r from-gold-light via-gold to-gold-light/70 shadow-[0_0_12px_rgba(234,211,156,0.55)]"
                      />
                    )}

                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-display text-sm italic transition-colors ${
                          isActive
                            ? "text-gold-light"
                            : "text-gold/45 group-hover:text-gold-light/80"
                        }`}
                      >
                        {item.numeral}.
                      </span>
                      <span
                        className={`font-display text-xl transition-colors ${
                          isActive
                            ? "text-cream"
                            : "text-cream/55 group-hover:text-cream/90"
                        }`}
                      >
                        {item.tabLabel}
                      </span>
                    </div>

                    <p
                      className={`mt-1 truncate font-ui text-[8px] tracking-[0.24em] uppercase transition-colors ${
                        isActive
                          ? "text-gold-light/85"
                          : "text-cream/35 group-hover:text-cream/60"
                      }`}
                    >
                      {item.trait.split(" · ")[0]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Minimal Brass Arrows + Crisp Single-Line Next Section Trigger */}
            <div className="flex items-center justify-between gap-4 pt-5 sm:gap-6 lg:shrink-0 lg:justify-end lg:border-l lg:border-gold/15 lg:pl-8">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous crest emblem"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-gold/35 bg-[#1B0409]/80 text-gold-light backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next crest emblem"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-gold/35 bg-[#1B0409]/80 text-gold-light backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <a
                href="#collection"
                className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-ui text-[9.5px] font-medium tracking-[0.22em] text-gold-light uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:text-cream sm:text-[10px] sm:tracking-[0.28em]"
              >
                <span>The Two Pours</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
