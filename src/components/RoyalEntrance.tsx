"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";

const LOGO_SRC = "/brand/BB logo 2.webp"; // Swap to transparent PNG once exported
const USE_BLACK_BG_BLEND = true; // Set to false when using transparent PNG
const DOORS_IMG = "/brand/royal-doors.webp";

type Stage = "sealed" | "opening" | "entered";

const NAV_ITEMS = [
  { num: "01", label: "The House", subtitle: "Sirmour Heritage", href: "#top" },
  {
    num: "02",
    label: "Our Philosophy",
    subtitle: "The 4 PM Standard",
    href: "#manifesto",
  },
  {
    num: "03",
    label: "Decode The Crest",
    subtitle: "Four Royal Emblems",
    href: "#lore",
  },
  {
    num: "04",
    label: "The Two Pours",
    subtitle: "Collagen & Energy",
    href: "#collection",
  },
  {
    num: "05",
    label: "Early Access",
    subtitle: "Find Your Pour",
    href: "#ledger",
  },
];

export default function RoyalEntrance({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState<Stage>("sealed");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock page scroll while gates are closed OR menu drawer is open
  useEffect(() => {
    const locked = stage !== "entered" || menuOpen;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [stage, menuOpen]);

  // Subtle backdrop transition once user scrolls past Hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleEnter = useCallback(() => {
    if (stage !== "sealed") return;
    setStage("opening");

    setTimeout(() => {
      setStage("entered");
    }, 1750);
  }, [stage]);

  // Keyboard shortcuts: Enter opens gates, Escape closes menu drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stage === "sealed" && e.key === "Enter") {
        handleEnter();
      } else if (menuOpen && e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, menuOpen, handleEnter]);

  const hasOpened = stage === "opening" || stage === "entered";

  return (
    <LayoutGroup>
      {/* FIXED ROYAL NAVBAR — Poster-Matched Split Gold Hairline Framing */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
          hasOpened ? "opacity-100" : "pointer-events-none opacity-0"
        } ${
          scrolled || menuOpen
            ? "border-b border-gold/20 bg-[#140207]/92 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.65)] backdrop-blur-md"
            : "bg-gradient-to-b from-[#120206]/95 via-[#120206]/55 to-transparent pt-4 pb-3 sm:pt-5"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:gap-8 sm:px-12">
          {/* Left Navigation + Signature Split Gold Hairline */}
          <div className="flex items-center gap-5 sm:gap-8">
            <nav className="hidden items-center gap-6 sm:flex">
              <a
                href="#manifesto"
                className="hidden whitespace-nowrap font-ui text-[10px] tracking-[0.28em] text-cream/85 uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] transition-colors hover:text-gold-light md:inline-block"
              >
                Philosophy
              </a>
              <a
                href="#lore"
                className="whitespace-nowrap font-ui text-[10px] tracking-[0.28em] text-cream/90 uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] transition-colors hover:text-gold-light"
              >
                The Crest
              </a>
            </nav>
            <div className="h-px flex-1 bg-gradient-to-r from-gold/20 via-gold/55 to-gold/75" />
          </div>

          {/* Centre Ascending Crest Target */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="relative flex min-h-[56px] items-center justify-center px-1 sm:min-h-[72px]"
          >
            {hasOpened && (
              <motion.img
                layoutId="bb-royal-crest"
                src={LOGO_SRC}
                alt="BB Bumble Royal Crest"
                transition={{
                  duration: 1.35,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className={`w-auto object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] transition-all duration-500 ${
                  scrolled ? "h-12 sm:h-14" : "h-14 sm:h-[74px]"
                } ${
                  USE_BLACK_BG_BLEND
                    ? "mix-blend-screen contrast-125 brightness-110"
                    : ""
                }`}
              />
            )}
          </a>

          {/* Right Signature Split Gold Hairline + Early Access Link + Luxury Hamburger */}
          <div className="flex items-center gap-4 sm:gap-7">
            <div className="h-px flex-1 bg-gradient-to-l from-gold/20 via-gold/55 to-gold/75" />
            <div className="flex items-center gap-5 sm:gap-7">
              <a
                href="#ledger"
                className="hidden whitespace-nowrap font-ui text-[10px] tracking-[0.28em] text-gold-light uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] transition-colors hover:text-cream sm:inline-block"
              >
                Early Access
              </a>

              {/* Architectural Luxury Hamburger Trigger */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                className="group relative flex h-9 w-9 shrink-0 cursor-pointer flex-col items-end justify-center gap-[6px] border border-gold/35 bg-[#160308]/65 px-2 backdrop-blur-sm transition-colors duration-300 hover:border-gold focus:outline-none"
              >
                <span
                  className={`block h-[1.5px] bg-gold-light transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    menuOpen
                      ? "w-full translate-y-[3.75px] rotate-45"
                      : "w-full group-hover:bg-cream"
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-gold-light transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    menuOpen
                      ? "w-full -translate-y-[3.75px] -rotate-45"
                      : "w-3/4 group-hover:w-full group-hover:bg-cream"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* FULL-WEBSITE ROYAL NAVIGATION DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm"
            />

            {/* Slide-In Velvet Burgundy Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
              className="royal-texture fixed inset-y-0 right-0 z-[35] flex w-full max-w-[100vw] flex-col justify-between overflow-y-auto border-l border-gold/25 bg-gradient-to-b from-[#20050B] via-[#180308] to-[#120206] px-6 pt-24 pb-8 shadow-[-24px_0_80px_rgba(0,0,0,0.85)] sm:max-w-md sm:px-12 sm:pt-28 sm:pb-10"
            >
              <div>
                <p className="font-ui text-[9px] tracking-[0.38em] text-gold/75 uppercase">
                  House Directory
                </p>
                <div className="mt-3 h-px w-full bg-gradient-to-r from-gold/45 to-transparent" />

                <nav className="mt-6 flex flex-col sm:mt-8">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.a
                      key={item.num}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 + idx * 0.055,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                      className="group flex flex-col gap-1 border-b border-gold/12 py-3.5 transition-colors hover:border-gold/45 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:py-4"
                    >
                      <div className="flex items-baseline gap-3.5 sm:gap-4">
                        <span className="font-ui text-[10px] tracking-[0.24em] text-gold/65 transition-colors group-hover:text-gold-light">
                          {item.num}
                        </span>
                        <span className="font-display text-2xl text-cream transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-light sm:text-3xl">
                          {item.label}
                        </span>
                      </div>
                      <span className="pl-7 font-ui text-[8.5px] tracking-[0.22em] text-cream/45 uppercase transition-colors group-hover:text-gold/80 sm:pl-0 sm:text-right">
                        {item.subtitle}
                      </span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Provenance */}
              <div className="pt-8">
                <div className="h-px w-full bg-gradient-to-r from-gold/35 via-gold/15 to-transparent" />
                <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-ui text-[9px] tracking-[0.3em] text-gold-light/85 uppercase">
                      BB · Bumble
                    </p>
                    <p className="mt-1 font-display text-sm italic text-cream/60">
                      Sirmour Heritage · Zero Sugar Prebiotic Soda
                    </p>
                  </div>
                  <a
                    href="https://instagram.com/bbbumble"
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 border border-gold/35 px-3.5 py-1.5 font-ui text-[9px] tracking-[0.26em] text-cream/80 uppercase transition-colors hover:border-gold hover:text-gold-light"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MAIN SITE — Camera glides forward smoothly through the parting gates */}
      <motion.div
        animate={{
          scale: hasOpened ? 1 : 1.06,
          filter: hasOpened ? "brightness(1)" : "brightness(0.55)",
        }}
        transition={{
          duration: 1.65,
          ease: [0.19, 1, 0.22, 1],
        }}
        className="origin-center"
      >
        {children}
      </motion.div>

      {/* PHOTOREALISTIC 3D ROYAL PALACE DOUBLE DOORS */}
      <AnimatePresence>
        {stage !== "entered" && (
          <div
            className={`royal-stage fixed inset-0 z-50 flex overflow-hidden ${
              stage === "opening" ? "pointer-events-none" : ""
            }`}
          >
            {/* LEFT PALACE DOOR */}
            <motion.div
              initial={{ x: "0%", rotateY: 0 }}
              animate={
                stage === "opening"
                  ? { x: "-102%", rotateY: -28 }
                  : { x: "0%", rotateY: 0 }
              }
              transition={{
                duration: 1.55,
                delay: 0.12,
                ease: [0.77, 0, 0.175, 1],
              }}
              style={{ transformOrigin: "left center" }}
              className="royal-panel-3d relative h-full w-1/2 overflow-hidden bg-burgundy-deep shadow-[24px_0_70px_rgba(0,0,0,0.85)]"
            >
              <img
                src={DOORS_IMG}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-full w-screen max-w-none select-none object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-gold/70 to-transparent" />
            </motion.div>

            {/* RIGHT PALACE DOOR */}
            <motion.div
              initial={{ x: "0%", rotateY: 0 }}
              animate={
                stage === "opening"
                  ? { x: "102%", rotateY: 28 }
                  : { x: "0%", rotateY: 0 }
              }
              transition={{
                duration: 1.55,
                delay: 0.12,
                ease: [0.77, 0, 0.175, 1],
              }}
              style={{ transformOrigin: "right center" }}
              className="royal-panel-3d relative h-full w-1/2 overflow-hidden bg-burgundy-deep shadow-[-24px_0_70px_rgba(0,0,0,0.85)]"
            >
              <img
                src={DOORS_IMG}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-full w-screen max-w-none select-none object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/45 via-transparent to-black/25" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-gold/70 to-transparent" />
            </motion.div>

            {/* CENTER CREST NESTLED INSIDE THE CARVED OVAL MEDALLION */}
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
              <motion.div
                animate={{ opacity: stage === "opening" ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute h-64 w-52 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,3,7,0.88)_35%,rgba(20,3,7,0)_75%)] sm:h-80 sm:w-64"
              />

              {stage === "sealed" && (
                <button
                  type="button"
                  onClick={handleEnter}
                  aria-label="Enter House of BB Bumble"
                  className="pointer-events-auto group relative cursor-pointer focus:outline-none"
                >
                  <motion.img
                    layoutId="bb-royal-crest"
                    src={LOGO_SRC}
                    alt="BB Bumble Royal Crest"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                    className={`relative h-36 w-auto object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-44 md:h-48 ${
                      USE_BLACK_BG_BLEND
                        ? "mix-blend-screen contrast-125 brightness-110"
                        : ""
                    }`}
                  />
                </button>
              )}
            </div>

            {/* BOTTOM ROYAL ENTRY TRIGGER (Flush to bottom edge) */}
            <motion.div
              animate={{
                opacity: stage === "opening" ? 0 : 1,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#120206] via-[#120206]/78 to-transparent px-5 pt-24 pb-8 text-center sm:px-6 sm:pb-10"
            >
              <p className="relative font-display text-lg italic tracking-[0.1em] text-cream/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-xl">
                The Sovereign Pour
              </p>

              <button
                type="button"
                onClick={handleEnter}
                className="pointer-events-auto group relative mt-4 cursor-pointer overflow-hidden border border-gold/80 bg-[#1B0409]/85 px-9 py-3.5 font-ui text-[10px] font-medium tracking-[0.3em] text-cream uppercase shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-sm transition-colors duration-500 hover:border-gold hover:text-burgundy-deep sm:px-12 sm:text-[11px] sm:tracking-[0.38em]"
              >
                <span className="absolute inset-0 translate-y-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
                <span className="relative z-10">Enter The House</span>
              </button>

              <span className="relative mt-3.5 font-ui text-[8.5px] tracking-[0.22em] text-gold-light/70 uppercase sm:text-[9px] sm:tracking-[0.34em]">
                Sirmour Heritage · Zero Sugar Prebiotic Soda
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
