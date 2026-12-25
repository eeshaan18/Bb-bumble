"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, Copy, RotateCcw } from "lucide-react";

type InquiryTrack = "COLLECTOR" | "HOSPITALITY";
type RitualHour = "XI_MORNING" | "IV_AFTERNOON" | "IX_DUSK";
type ChestSize = "DISCOVERY_6" | "SOVEREIGN_12";

interface SommelierPrescription {
  id: RitualHour;
  roman: string;
  timeLabel: string;
  shortTag: string;
  momentTitle: string;
  targetAngle: number; // Clockwise degrees from XII (0 deg)
  pourName: string;
  pourAccent: string;
  editionTag: string;
  chestMix6: string;
  chestMix12: string;
  serveTemp: string;
  glassware: string;
  garnish: string;
  note: string;
  previewMode: "collagen" | "energy" | "dual";
}

interface ConfirmedEntry {
  registryNumber: number;
  track: InquiryTrack;
  fullName: string;
  email: string;
  city: string;
  ritualHour: RitualHour | null;
  prescribedPour: string | null;
  chestSize: ChestSize | null;
  venueName: string | null;
  venueType: string | null;
  referenceCode: string;
  alreadyRegistered?: boolean;
}

const PRESCRIPTIONS: SommelierPrescription[] = [
  {
    id: "XI_MORNING",
    roman: "XI",
    timeLabel: "11:00 AM",
    shortTag: "11:00 AM · Expression I",
    momentTitle: "Morning Salon",
    targetAngle: 330,
    pourName: "Collagen",
    pourAccent: "for Healthy Skin",
    editionTag: "Champagne Cream",
    chestMix6: "6 × Collagen (Champagne Cream)",
    chestMix12: "12 × Collagen (Champagne Cream)",
    serveTemp: "4°C Chilled",
    glassware: "Cut-Crystal Flute",
    garnish: "Bare Over Clear Ice",
    note: "A luminous late-morning pour after espresso—pairing zero-sugar prebiotic fibre with daily skin radiance.",
    previewMode: "collagen",
  },
  {
    id: "IV_AFTERNOON",
    roman: "IV",
    timeLabel: "4:00 PM",
    shortTag: "4:00 PM · Expression II",
    momentTitle: "The 4 PM Standard",
    targetAngle: 120,
    pourName: "Clean Energy",
    pourAccent: "with Crisp Focus",
    editionTag: "Royal Burgundy",
    chestMix6: "6 × Clean Energy (Royal Burgundy)",
    chestMix12: "12 × Clean Energy (Royal Burgundy)",
    serveTemp: "3°C Ice-Cold",
    glassware: "Faceted Coupe",
    garnish: "Expressed Orange Zest",
    note: "Our signature afternoon elevation—measured clean caffeine and prebiotic effervescence with zero sugar crash.",
    previewMode: "energy",
  },
  {
    id: "IX_DUSK",
    roman: "IX",
    timeLabel: "9:00 PM",
    shortTag: "9:00 PM · Dual Flight",
    momentTitle: "The House Flight",
    targetAngle: 270,
    pourName: "The Sovereign",
    pourAccent: "Dual Flight",
    editionTag: "Cream & Burgundy",
    chestMix6: "3 × Collagen + 3 × Clean Energy",
    chestMix12: "6 × Collagen + 6 × Clean Energy",
    serveTemp: "3–4°C Chilled",
    glassware: "Coupe & Flute Pair",
    garnish: "Chilled Crystal Service",
    note: "Pour Collagen as a crisp zero-proof evening aperitif and reserve Clean Energy for tomorrow's 4 PM cadence.",
    previewMode: "dual",
  },
];

const VENUE_TYPES = [
  "Luxury Hotel / Resort",
  "Fine Dining / Lounge",
  "Private Members' Club",
  "Curated Concept Store",
];

const HOSPITALITY_PILLARS = [
  {
    num: "I",
    label: "Minibar & Terrace Format",
    detail: "250 ml satin-matte slim cans designed to sit beside crystal glassware.",
  },
  {
    num: "II",
    label: "Zero-Proof Luxury Margin",
    detail: "Elevates non-alcoholic aperitif and afternoon service with zero sugar.",
  },
  {
    num: "III",
    label: "Complimentary Trade Kit",
    detail: "Private 4-can velvet tasting box dispatched ahead of our 2027 debut.",
  },
];

const CLOCK_NUMERALS: {
  label: string;
  angle: number;
  interactiveId?: RitualHour;
}[] = [
  { label: "XII", angle: 0 },
  { label: "I", angle: 30 },
  { label: "II", angle: 60 },
  { label: "III", angle: 90 },
  { label: "IV", angle: 120, interactiveId: "IV_AFTERNOON" },
  { label: "V", angle: 150 },
  { label: "VI", angle: 180 },
  { label: "VII", angle: 210 },
  { label: "VIII", angle: 240 },
  { label: "IX", angle: 270, interactiveId: "IX_DUSK" },
  { label: "X", angle: 300 },
  { label: "XI", angle: 330, interactiveId: "XI_MORNING" },
];

// Deterministic rounding prevents Node/Browser trig precision hydration mismatches
const round = (n: number) => Number(n.toFixed(2));

/** Center-Locked Architectural Brass Horology Dial */
function BrassRitualDial({
  activeId,
  handRotation,
  onSelect,
}: {
  activeId: RitualHour;
  handRotation: number;
  onSelect: (id: RitualHour) => void;
}) {
  return (
    <div className="relative mx-auto flex w-full max-w-[268px] flex-col items-center sm:max-w-[280px]">
      {/* Warm Ambient Brass Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.2)_0%,rgba(59,11,22,0.08)_55%,transparent_75%)] blur-xl"
      />

      <svg
        viewBox="0 0 320 320"
        className="relative h-auto w-full select-none"
        role="group"
        aria-label="Interactive Sommelier Ritual Clock Dial"
      >
        <defs>
          <radialGradient id="dialPlate" cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#2E0813" />
            <stop offset="68%" stopColor="#170308" />
            <stop offset="100%" stopColor="#0D0104" />
          </radialGradient>
          <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E6BC" />
            <stop offset="48%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#7C5B26" />
          </linearGradient>
        </defs>

        {/* Outer Bezel & Recessed Guilloché Rings */}
        <circle
          cx="160"
          cy="160"
          r="146"
          fill="url(#dialPlate)"
          stroke="url(#brassRing)"
          strokeWidth="1.6"
          strokeOpacity="0.8"
        />
        <circle
          cx="160"
          cy="160"
          r="138"
          fill="none"
          stroke="#C5A059"
          strokeWidth="0.6"
          strokeOpacity="0.34"
        />
        <circle
          cx="160"
          cy="160"
          r="94"
          fill="none"
          stroke="#C5A059"
          strokeWidth="0.65"
          strokeOpacity="0.28"
          strokeDasharray="2 5"
        />
        <circle
          cx="160"
          cy="160"
          r="56"
          fill="none"
          stroke="#C5A059"
          strokeWidth="0.5"
          strokeOpacity="0.2"
        />

        {/* 60 Precision Minute Hairline Ticks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const deg = i * 6;
          const isHour = i % 5 === 0;
          const rad = ((deg - 90) * Math.PI) / 180;
          const r1 = isHour ? 130 : 134.5;
          const r2 = 138;
          return (
            <line
              key={i}
              x1={round(160 + r1 * Math.cos(rad))}
              y1={round(160 + r1 * Math.sin(rad))}
              x2={round(160 + r2 * Math.cos(rad))}
              y2={round(160 + r2 * Math.sin(rad))}
              stroke="#EAD39C"
              strokeWidth={isHour ? "1.2" : "0.55"}
              strokeOpacity={isHour ? "0.62" : "0.24"}
            />
          );
        })}

        {/* Roman Numerals & Interactive Ceremonial Hour Stations (XI, IV, IX) */}
        {CLOCK_NUMERALS.map((item) => {
          const rad = ((item.angle - 90) * Math.PI) / 180;
          const nx = round(160 + 114 * Math.cos(rad));
          const ny = round(160 + 114 * Math.sin(rad));
          const isInteractive = Boolean(item.interactiveId);
          const isSelected = item.interactiveId === activeId;

          if (!isInteractive) {
            return (
              <text
                key={item.label}
                x={nx}
                y={ny}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#F4ECE0"
                fillOpacity="0.28"
                fontSize="11"
                fontFamily="var(--font-cormorant), Georgia, serif"
                letterSpacing="0.06em"
              >
                {item.label}
              </text>
            );
          }

          return (
            <g
              key={item.label}
              onClick={() => item.interactiveId && onSelect(item.interactiveId)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Select ${item.label} ritual hour`}
              onKeyDown={(e) => {
                if (
                  (e.key === "Enter" || e.key === " ") &&
                  item.interactiveId
                ) {
                  e.preventDefault();
                  onSelect(item.interactiveId);
                }
              }}
            >
              {/* Generous Invisible Hit Target */}
              <circle cx={nx} cy={ny} r="23" fill="transparent" />

              {/* Outer Pulse Halo when Active */}
              {isSelected && (
                <circle
                  cx={nx}
                  cy={ny}
                  r="20"
                  fill="none"
                  stroke="#EAD39C"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />
              )}

              {/* Interactive Medallion Station */}
              <circle
                cx={nx}
                cy={ny}
                r={isSelected ? "16" : "13.5"}
                fill={isSelected ? "#C5A059" : "#1E050C"}
                fillOpacity={isSelected ? "0.28" : "0.9"}
                stroke={isSelected ? "#F6E7C1" : "#C5A059"}
                strokeWidth={isSelected ? "1.4" : "0.8"}
                strokeOpacity={isSelected ? "1" : "0.52"}
                className="transition-all duration-300"
              />

              <text
                x={nx}
                y={round(ny + 0.5)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isSelected ? "#FFF6DF" : "#EAD39C"}
                fontSize={isSelected ? "13.5" : "12"}
                fontWeight={isSelected ? "600" : "500"}
                fontFamily="var(--font-cormorant), Georgia, serif"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* CLOCK HANDS ANCHORED MATHEMATICALLY TO CENTER (160, 160) */}
        <g transform="translate(160, 160)">
          {/* Subtle Slender Minute Hand Poised at XII (Top of the Hour) */}
          <line
            x1="0"
            y1="18"
            x2="0"
            y2="-98"
            stroke="#EAD39C"
            strokeWidth="0.9"
            strokeOpacity="0.34"
          />

          {/* Spring-Physics Sweeping Breguet Hour Hand — Symmetric r=110 circle locks pivot to (0,0) */}
          <motion.g
            initial={false}
            animate={{ rotate: handRotation }}
            transition={{ type: "spring", stiffness: 68, damping: 16, mass: 0.9 }}
          >
            <circle
              cx="0"
              cy="0"
              r="110"
              fill="none"
              stroke="none"
              className="pointer-events-none"
            />
            {/* Counterweight Tail */}
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="28"
              stroke="#C5A059"
              strokeWidth="1.6"
              strokeOpacity="0.72"
            />
            <circle cx="0" cy="28" r="2.8" fill="#C5A059" fillOpacity="0.88" />

            {/* Sculpted Breguet-Style Spear Hour Hand */}
            <path
              d="M -2.6 0 L -1.2 -54 L -3.8 -66 L 0 -86 L 3.8 -66 L 1.2 -54 L 2.6 0 Z"
              fill="url(#brassRing)"
            />
            {/* Open Moon Eyelet near Spear Tip */}
            <circle
              cx="0"
              cy="-66"
              r="2.3"
              fill="#170308"
              stroke="#F6E7C1"
              strokeWidth="1"
            />
          </motion.g>

          {/* Central Engraved Royal Star Cap */}
          <circle
            cx="0"
            cy="0"
            r="11"
            fill="#160308"
            stroke="url(#brassRing)"
            strokeWidth="1.5"
          />
          <path
            d="M0 -7L1.4 -1.4L7 0L1.4 1.4L0 7L-1.4 1.4L-7 0L-1.4 -1.4L0 -7Z"
            fill="#F6E7C1"
          />
        </g>
      </svg>

      {/* Tactile Hour Selector Pills Directly Beneath Dial */}
      <div className="mt-4 grid w-full grid-cols-3 gap-1.5 sm:gap-2">
        {PRESCRIPTIONS.map((p) => {
          const isSelected = p.id === activeId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className={`cursor-pointer border px-1.5 py-2 text-center transition-all duration-300 sm:px-2 ${
                isSelected
                  ? "border-gold bg-gold/20 text-gold-light shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  : "border-gold/22 bg-[#160308]/80 text-cream/65 hover:border-gold/55 hover:text-cream"
              }`}
            >
              <span className="block whitespace-nowrap font-display text-xs italic sm:text-sm">
                {p.roman} · {p.timeLabel}
              </span>
              <span className="mt-0.5 block truncate font-ui text-[7px] tracking-[0.12em] uppercase opacity-80 sm:text-[7.5px] sm:tracking-[0.18em]">
                {p.momentTitle.replace("The ", "")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function RoyalLedgerForm() {
  const [track, setTrack] = useState<InquiryTrack>("COLLECTOR");
  const [ritualHour, setRitualHour] = useState<RitualHour>("IV_AFTERNOON");
  const [handRotation, setHandRotation] = useState<number>(120);
  const [chestSize, setChestSize] = useState<ChestSize>("DISCOVERY_6");

  // Shared intake fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Hospitality-only fields
  const [venueName, setVenueName] = useState("");
  const [venueType, setVenueType] = useState(VENUE_TYPES[0]);
  const [roleTitle, setRoleTitle] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedEntry | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const activePrescription =
    PRESCRIPTIONS.find((p) => p.id === ritualHour) || PRESCRIPTIONS[1];

  // Shortest-arc rotation update so the brass hand always sweeps naturally
  const handleSelectHour = (nextId: RitualHour) => {
    const next = PRESCRIPTIONS.find((p) => p.id === nextId);
    if (!next) return;
    setRitualHour(nextId);
    setHandRotation((prev) => {
      const delta = ((((next.targetAngle - prev) % 360) + 540) % 360) - 180;
      return prev + delta;
    });
  };

  const handleTrackSwitch = (next: InquiryTrack) => {
    setTrack(next);
    setError(null);
    setConfirmed(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/ledger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          fullName,
          email,
          city,
          whatsapp,
          ritualHour,
          prescribedPour: `${activePrescription.pourName} ${activePrescription.pourAccent}`,
          chestSize,
          venueName,
          venueType,
          roleTitle,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please verify your details and try again.");
        setSubmitting(false);
        return;
      }

      setConfirmed(data as ConfirmedEntry);
    } catch {
      setError("Connection interrupted. Please try submitting once more.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!confirmed?.referenceCode) return;
    try {
      await navigator.clipboard.writeText(confirmed.referenceCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleReset = () => {
    setConfirmed(null);
    setError(null);
    setFullName("");
    setEmail("");
    setCity("");
    setWhatsapp("");
    setVenueName("");
    setRoleTitle("");
  };

  const selectedChestBreakdown =
    chestSize === "SOVEREIGN_12"
      ? activePrescription.chestMix12
      : activePrescription.chestMix6;

  return (
    <section
      id="ledger"
      className="relative overflow-hidden bg-[#120206] text-cream"
    >
      {/* FULL-BLEED ROYAL ARCHIVAL CHAMBER BACKDROP */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          loading="lazy"
          decoding="async"
          src="/brand/ledger-vault.webp"
          alt="House of BB Bumble Royal Archival Writing Chamber"
          className="h-full w-full object-cover object-center opacity-90"
        />

        {/* Balanced Architectural Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 88% 72% at 50% 42%, rgba(18,3,8,0.46) 0%, rgba(16,2,6,0.72) 60%, rgba(11,1,4,0.92) 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#140207] via-[#140207]/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B0104] via-[#0B0104]/80 to-transparent" />
      </div>

      {/* SEAMLESS 8-POINT ROYAL STAR CHAPTER SEAM */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center gap-4 px-5 pt-2 sm:px-6"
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

      <div className="relative z-20 mx-auto max-w-7xl px-5 pt-16 pb-20 sm:px-12 lg:px-14 lg:pt-20 lg:pb-24">
        {/* CENTRED ARCHIVAL HEADER + DUAL-TRACK SWITCHER */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-ui text-[9px] font-medium tracking-[0.28em] text-gold-light/95 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-[10px] sm:tracking-[0.42em]">
            05  ·  Find Your Pour & Early Access
          </p>

          <h2 className="mt-3 font-display text-4xl font-normal leading-[1.04] tracking-[0.01em] text-cream drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-[54px]">
            Your Ritual,{" "}
            <span className="text-gold-foil italic font-medium">
              Reserved for 2027.
            </span>
          </h2>

          {/* DUAL-TRACK ARCHITECTURAL MODE TABS */}
          <div className="mx-auto mt-6 grid w-full max-w-md grid-cols-2 border border-gold/45 bg-[#140207]/80 p-1 shadow-[0_14px_38px_rgba(0,0,0,0.6)] backdrop-blur-md sm:inline-grid sm:w-auto sm:max-w-none">
            <button
              type="button"
              onClick={() => handleTrackSwitch("COLLECTOR")}
              className={`relative cursor-pointer px-2.5 py-2.5 font-ui text-[8px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 sm:px-8 sm:text-[9.5px] sm:tracking-[0.26em] ${
                track === "COLLECTOR"
                  ? "text-burgundy-deep"
                  : "text-cream/75 hover:text-gold-light"
              }`}
            >
              {track === "COLLECTOR" && (
                <motion.span
                  layoutId="vault-track-pill"
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute inset-0 bg-gradient-to-b from-gold-light via-gold to-[#A8823D]"
                />
              )}
              <span className="relative z-10">I. Private Collectors</span>
            </button>

            <button
              type="button"
              onClick={() => handleTrackSwitch("HOSPITALITY")}
              className={`relative cursor-pointer px-2.5 py-2.5 font-ui text-[8px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 sm:px-8 sm:text-[9.5px] sm:tracking-[0.26em] ${
                track === "HOSPITALITY"
                  ? "text-burgundy-deep"
                  : "text-cream/75 hover:text-gold-light"
              }`}
            >
              {track === "HOSPITALITY" && (
                <motion.span
                  layoutId="vault-track-pill"
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute inset-0 bg-gradient-to-b from-gold-light via-gold to-[#A8823D]"
                />
              )}
              <span className="relative z-10">II. Hotels & Lounges</span>
            </button>
          </div>
        </motion.div>

        {/* ================================================================ */}
        {/* MAIN 12-COLUMN STAGE — BALANCED HEIGHT, ZERO DEAD SPACE          */}
        {/* ================================================================ */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 6 COLUMNS: SOMMELIER HOROLOGY DIAL (Track I) OR HOSPITALITY BRIEF (Track II) */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full flex-col justify-between border border-gold/40 bg-[#140207]/68 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.68)] backdrop-blur-md sm:p-8">
              {/* Precision Mitered Gold Corner Accents */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-gold-light/65" />
              <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-gold-light/65" />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-gold-light/65" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-gold-light/65" />

              <AnimatePresence mode="wait">
                {track === "COLLECTOR" ? (
                  <motion.div
                    key="left-sommelier"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="flex h-full flex-col justify-between gap-6"
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/22 pb-3">
                      <span className="font-ui text-[8px] font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-[8.5px] sm:tracking-[0.34em]">
                        Sommelier Ritual Concierge
                      </span>
                      <span className="font-ui text-[8px] tracking-[0.22em] text-cream/60 uppercase sm:tracking-[0.26em]">
                        Select Hour · XI · IV · IX
                      </span>
                    </div>

                    {/* Center-Locked Interactive Brass Dial */}
                    <div className="py-1">
                      <BrassRitualDial
                        activeId={ritualHour}
                        handRotation={handRotation}
                        onSelect={handleSelectHour}
                      />
                    </div>

                    {/* Live Prescribed Pour Dossier */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePrescription.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.32 }}
                        className="border-t border-gold/25 pt-5"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                          {/* Unobstructed 3:2 Can Thumbnail(s) */}
                          {activePrescription.previewMode === "dual" ? (
                            <div className="grid w-full shrink-0 grid-cols-2 gap-1.5 sm:w-[164px]">
                              <div className="aspect-[3/2] overflow-hidden border border-gold/40 bg-[#EFE6D8]">
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src="/brand/studio-collagen-wide.webp"
                                  alt="Collagen Pour"
                                  className="h-full w-full object-cover object-center"
                                />
                              </div>
                              <div className="aspect-[3/2] overflow-hidden border border-gold/40 bg-[#120206]">
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src="/brand/studio-energy-wide.webp"
                                  alt="Clean Energy Pour"
                                  className="h-full w-full object-cover object-center"
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="aspect-[3/2] w-full shrink-0 overflow-hidden border border-gold/40 bg-[#120206] sm:w-[144px]">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={
                                  activePrescription.previewMode === "collagen"
                                    ? "/brand/studio-collagen-wide.webp"
                                    : "/brand/studio-energy-wide.webp"
                                }
                                alt={activePrescription.pourName}
                                className="h-full w-full object-cover object-center"
                              />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <p className="font-ui text-[8px] font-semibold tracking-[0.24em] text-gold-light uppercase sm:tracking-[0.28em]">
                              {activePrescription.shortTag}  · {" "}
                              {activePrescription.editionTag}
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-normal leading-tight text-cream sm:text-[26px]">
                              {activePrescription.pourName}{" "}
                              <span className="text-gold-foil italic font-medium">
                                {activePrescription.pourAccent}
                              </span>
                            </h3>
                            <p className="mt-1.5 font-body text-xs leading-relaxed text-cream/80 sm:text-[13px]">
                              {activePrescription.note}
                            </p>
                          </div>
                        </div>

                        {/* Serving Protocol Micro-Specs */}
                        <div className="mt-4 grid grid-cols-3 divide-x divide-gold/20 border-t border-gold/18 pt-3.5 text-left">
                          <div className="pr-2 sm:pr-3">
                            <p className="font-ui text-[7px] tracking-[0.2em] text-gold-light/85 uppercase sm:text-[7.5px] sm:tracking-[0.24em]">
                              Temp
                            </p>
                            <p className="mt-0.5 font-display text-sm text-cream sm:text-base">
                              {activePrescription.serveTemp}
                            </p>
                          </div>
                          <div className="px-2 sm:px-3">
                            <p className="font-ui text-[7px] tracking-[0.2em] text-gold-light/85 uppercase sm:text-[7.5px] sm:tracking-[0.24em]">
                              Crystal
                            </p>
                            <p className="mt-0.5 font-display text-sm text-cream sm:text-base">
                              {activePrescription.glassware}
                            </p>
                          </div>
                          <div className="pl-2 sm:pl-3">
                            <p className="font-ui text-[7px] tracking-[0.2em] text-gold-light/85 uppercase sm:text-[7.5px] sm:tracking-[0.24em]">
                              Finish
                            </p>
                            <p className="mt-0.5 font-display text-sm text-cream sm:text-base">
                              {activePrescription.garnish}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  /* TRACK II LEFT PANEL: LUXURY HOSPITALITY & STOCKIST BRIEF */
                  <motion.div
                    key="left-hospitality"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="flex h-full flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/22 pb-3">
                        <span className="font-ui text-[8px] font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-[8.5px] sm:tracking-[0.34em]">
                          Trade & Hospitality Programme
                        </span>
                        <span className="font-ui text-[8px] tracking-[0.22em] text-cream/60 uppercase sm:tracking-[0.26em]">
                          2027 Founding Stockists
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl font-normal leading-[1.08] text-cream sm:text-[36px]">
                        Designed for India's Finest{" "}
                        <span className="text-gold-foil italic font-medium">
                          Minibars & Lounges.
                        </span>
                      </h3>

                      <p className="mt-3 font-body text-sm leading-[1.78] text-cream/82">
                        Modern luxury guests expect more than sugary colas and
                        generic tonic water. BB · Bumble brings heritage
                        table-presence and clean zero-sugar prebiotic craft to
                        five-star hospitality, private clubs, and curated retail.
                      </p>

                      {/* Matched 3:2 Dual Can Visual Strip */}
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="overflow-hidden border border-gold/35 bg-[#EFE6D8]">
                          <img
                            loading="lazy"
                            decoding="async"
                            src="/brand/studio-collagen-wide.webp"
                            alt="BB Bumble Collagen Can for Day Service"
                            className="aspect-[3/2] w-full object-cover object-center"
                          />
                          <p className="border-t border-burgundy/15 px-2.5 py-1.5 font-ui text-[7px] font-semibold tracking-[0.16em] text-burgundy uppercase sm:px-3 sm:text-[7.5px] sm:tracking-[0.22em]">
                            I · Day & Wellness
                          </p>
                        </div>
                        <div className="overflow-hidden border border-gold/35 bg-[#120206]">
                          <img
                            loading="lazy"
                            decoding="async"
                            src="/brand/studio-energy-wide.webp"
                            alt="BB Bumble Clean Energy Can for Lounge Service"
                            className="aspect-[3/2] w-full object-cover object-center"
                          />
                          <p className="border-t border-gold/20 px-2.5 py-1.5 font-ui text-[7px] font-semibold tracking-[0.16em] text-gold-light uppercase sm:px-3 sm:text-[7.5px] sm:tracking-[0.22em]">
                            II · 4 PM & Lounge
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 3 Trade Pillars */}
                    <div className="divide-y divide-gold/18 border-t border-gold/22 pt-1">
                      {HOSPITALITY_PILLARS.map((item) => (
                        <div
                          key={item.num}
                          className="flex items-baseline gap-4 py-3"
                        >
                          <span className="font-display text-sm italic text-gold-light">
                            {item.num}.
                          </span>
                          <div>
                            <p className="font-ui text-[9px] font-semibold tracking-[0.24em] text-cream uppercase sm:tracking-[0.26em]">
                              {item.label}
                            </p>
                            <p className="mt-0.5 font-body text-xs text-cream/72">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT 6 COLUMNS: PRIVATE ALLOCATION FOLIO — ZERO EMPTY DEAD SPACE */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full flex-col border border-gold/40 bg-[#140207]/74 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.68)] backdrop-blur-md sm:p-8 lg:p-9">
              {/* Precision Mitered Gold Corner Accents */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-gold-light/65" />
              <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-gold-light/65" />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-gold-light/65" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-gold-light/65" />

              <AnimatePresence mode="wait">
                {!confirmed ? (
                  <motion.form
                    key={`form-${track}`}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="flex h-full flex-col gap-5"
                  >
                    {/* Folio Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/22 pb-3">
                      <span className="font-ui text-[8px] font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-[8.5px] sm:tracking-[0.34em]">
                        {track === "COLLECTOR"
                          ? "Private Allocation"
                          : "Request Private Tasting Kit"}
                      </span>
                      <span className="font-ui text-[8px] tracking-[0.22em] text-cream/60 uppercase sm:tracking-[0.26em]">
                        {track === "COLLECTOR"
                          ? "48-Hr Early Access · 2027"
                          : "Direct Trade Concierge"}
                      </span>
                    </div>

                    {/* Track I: Synced Horology Readout + Interactive Chest Size */}
                    {track === "COLLECTOR" && (
                      <>
                        <div className="flex items-center justify-between gap-3 border border-gold/35 bg-[#1F050D]/75 px-3.5 py-3 sm:px-4">
                          <div className="min-w-0">
                            <p className="font-ui text-[7.5px] tracking-[0.22em] text-gold-light/85 uppercase sm:tracking-[0.28em]">
                              Synced With Horology Dial ({activePrescription.roman} ·{" "}
                              {activePrescription.timeLabel})
                            </p>
                            <p className="mt-0.5 truncate font-display text-lg text-cream sm:text-xl">
                              {activePrescription.pourName}{" "}
                              <span className="italic text-gold-light">
                                {activePrescription.pourAccent}
                              </span>
                            </p>
                          </div>
                          <span className="shrink-0 border border-gold/45 bg-gold/10 px-2.5 py-1 font-ui text-[7.5px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                            2027
                          </span>
                        </div>

                        <div>
                          <label className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase">
                            Select Launch Chest
                          </label>
                          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {[
                              {
                                id: "DISCOVERY_6" as ChestSize,
                                title: "Discovery Box",
                                sub: "6 × 250 ml Cans",
                              },
                              {
                                id: "SOVEREIGN_12" as ChestSize,
                                title: "Sovereign Chest",
                                sub: "12 × 250 ml Cans",
                              },
                            ].map((box) => {
                              const active = chestSize === box.id;
                              return (
                                <button
                                  key={box.id}
                                  type="button"
                                  onClick={() => setChestSize(box.id)}
                                  className={`relative flex cursor-pointer items-center justify-between border px-4 py-3 text-left transition-all duration-300 ${
                                    active
                                      ? "border-gold bg-gold/[0.16] shadow-[inset_0_0_24px_rgba(197,160,89,0.12)]"
                                      : "border-gold/25 bg-[#1A0308]/55 hover:border-gold/55"
                                  }`}
                                >
                                  <div>
                                    <p className="font-display text-lg text-cream">
                                      {box.title}
                                    </p>
                                    <p className="mt-0.5 font-ui text-[8px] tracking-[0.22em] text-gold-light/85 uppercase">
                                      {box.sub}
                                    </p>
                                  </div>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                      active
                                        ? "border-gold-light bg-gold text-burgundy-deep"
                                        : "border-gold/30"
                                    }`}
                                  >
                                    {active && (
                                      <Check className="h-3 w-3 stroke-[2.5]" />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Track II: Property / Venue & Unmistakable Category Selector */}
                    {track === "HOSPITALITY" && (
                      <div className="space-y-5">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="vault-venue"
                              className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                            >
                              Property / Venue Name *
                            </label>
                            <input
                              id="vault-venue"
                              type="text"
                              required
                              value={venueName}
                              onChange={(e) => setVenueName(e.target.value)}
                              placeholder="e.g. The Oberoi / Perch"
                              className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-display text-xl text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="vault-role"
                              className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                            >
                              Your Role
                            </label>
                            <input
                              id="vault-role"
                              type="text"
                              value={roleTitle}
                              onChange={(e) => setRoleTitle(e.target.value)}
                              placeholder="F&B Director / Founder"
                              className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-body text-[15px] text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase">
                            Establishment Category
                          </label>
                          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {VENUE_TYPES.map((vt) => {
                              const selected = venueType === vt;
                              return (
                                <button
                                  key={vt}
                                  type="button"
                                  onClick={() => setVenueType(vt)}
                                  className={`flex cursor-pointer items-center justify-between gap-2 border px-3.5 py-2.5 text-left font-ui text-[8.5px] font-semibold tracking-[0.16em] uppercase transition-all duration-250 sm:text-[8px] sm:tracking-[0.18em] ${
                                    selected
                                      ? "border-gold bg-gold/[0.2] text-cream shadow-[inset_0_0_18px_rgba(197,160,89,0.14)]"
                                      : "border-gold/22 bg-[#1A0308]/55 text-cream/65 hover:border-gold/55 hover:text-cream"
                                  }`}
                                >
                                  <span>{vt}</span>
                                  <span
                                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                      selected
                                        ? "border-gold-light bg-gold text-burgundy-deep"
                                        : "border-gold/30"
                                    }`}
                                  >
                                    {selected && (
                                      <Check className="h-2.5 w-2.5 stroke-[2.8]" />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Shared Contact Fields */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vault-name"
                          className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                        >
                          Full Name *
                        </label>
                        <input
                          id="vault-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Aarav Singhania"
                          className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-display text-xl text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vault-city"
                          className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                        >
                          City *
                        </label>
                        <input
                          id="vault-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="New Delhi / Mumbai"
                          className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-body text-[15px] text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vault-email"
                          className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                        >
                          {track === "HOSPITALITY"
                            ? "Work Email *"
                            : "Email Address *"}
                        </label>
                        <input
                          id="vault-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@domain.com"
                          className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-body text-[15px] text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vault-whatsapp"
                          className="block font-ui text-[8.5px] font-semibold tracking-[0.3em] text-gold-light/90 uppercase"
                        >
                          WhatsApp / Phone
                        </label>
                        <input
                          id="vault-whatsapp"
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-2 w-full border-b border-gold/35 bg-transparent pb-2 font-body text-[15px] text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="border-l-2 border-gold bg-burgundy/70 px-4 py-2.5 font-body text-sm text-cream">
                        {error}
                      </p>
                    )}

                    {/* LIVE DISPATCH SUMMARY PLAQUE */}
                    <div className="mt-auto border-y border-gold/22 bg-[#1C040A]/55 px-4 py-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-ui text-[8px] font-semibold tracking-[0.28em] text-gold-light/90 uppercase">
                          {track === "COLLECTOR"
                            ? "Your Early Access Allocation"
                            : "Complimentary Trade Tasting Kit"}
                        </span>
                        <span className="font-ui text-[8px] tracking-[0.24em] text-cream/55 uppercase">
                          {track === "COLLECTOR"
                            ? "No Payment Today"
                            : "Pan-India Courier"}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-lg italic text-cream/92">
                        {track === "COLLECTOR"
                          ? selectedChestBreakdown
                          : "2 × Collagen + 2 × Clean Energy in embossed burgundy velvet presentation box"}
                      </p>
                    </div>

                    {/* Double-Bordered Luxury Submit Trigger */}
                    <div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group relative inline-flex w-full cursor-pointer items-center justify-center border border-gold/85 bg-[#1B0409] p-[3px] shadow-[0_14px_36px_rgba(0,0,0,0.75)] transition-all duration-400 hover:border-gold-light disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span className="relative inline-flex w-full items-center justify-center gap-3 overflow-hidden border border-gold/40 bg-gradient-to-b from-gold-light via-gold to-[#A8823D] px-6 py-3.5 font-ui text-[9.5px] font-semibold tracking-[0.24em] text-burgundy-deep uppercase transition-colors duration-400 group-hover:text-cream sm:px-8 sm:text-[10px] sm:tracking-[0.3em]">
                          <span className="absolute inset-0 translate-y-full bg-burgundy-deep transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
                          <span className="relative z-10">
                            {submitting
                              ? "Recording Entry..."
                              : track === "COLLECTOR"
                              ? "Reserve Early Access"
                              : "Request Trade Tasting Kit"}
                          </span>
                          <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </button>

                      <p className="mt-3 text-center font-ui text-[8px] tracking-[0.22em] text-cream/52 uppercase sm:tracking-[0.24em]">
                        {track === "COLLECTOR"
                          ? "Private 48-hour dispatch window ahead of public 2027 launch"
                          : "Dedicated trade concierge response within 48 business hours"}
                      </p>
                    </div>
                  </motion.form>
                ) : (
                  /* CONFIRMED SOVEREIGN ALLOCATION / TRADE DOSSIER */
                  <motion.div
                    key="vault-confirmed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                    className="flex h-full flex-col justify-between py-2"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-gold/25 pb-4">
                        <span className="font-ui text-[9px] font-semibold tracking-[0.34em] text-gold-light uppercase">
                          {confirmed.track === "HOSPITALITY"
                            ? "Trade Concierge Logged"
                            : confirmed.alreadyRegistered
                            ? "Allocation Record Restored"
                            : "Early Access Reserved"}
                        </span>
                        <span className="font-display text-lg italic text-gold-light">
                          No. {String(confirmed.registryNumber).padStart(4, "0")}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-4xl font-normal leading-tight text-cream">
                        {confirmed.track === "HOSPITALITY"
                          ? "Your Tasting Kit is Queued,"
                          : "Welcome to the House,"}{" "}
                        <span className="text-gold-foil block italic font-medium">
                          {confirmed.track === "HOSPITALITY"
                            ? `${confirmed.venueName}.`
                            : `${confirmed.fullName.split(" ")[0]}.`}
                        </span>
                      </h3>

                      <p className="mt-4 font-body text-[15px] leading-relaxed text-cream/82">
                        {confirmed.track === "HOSPITALITY" ? (
                          <>
                            Our Trade Concierge has logged{" "}
                            <strong className="font-medium text-cream">
                              {confirmed.venueName}
                            </strong>{" "}
                            ({confirmed.venueType}) in {confirmed.city}. We will
                            reach out to{" "}
                            <span className="text-gold-light">
                              {confirmed.email}
                            </span>{" "}
                            to coordinate your 4-can velvet tasting dispatch.
                          </>
                        ) : (
                          <>
                            Your{" "}
                            <strong className="font-medium text-cream">
                              {confirmed.chestSize === "SOVEREIGN_12"
                                ? "12-Can Sovereign Chest"
                                : "6-Can Discovery Box"}
                            </strong>{" "}
                            preference for{" "}
                            <span className="text-gold-light">
                              {confirmed.prescribedPour}
                            </span>{" "}
                            is recorded for 2027 Early Access. You will receive
                            private 48-hour early access before the public
                            launch.
                          </>
                        )}
                      </p>

                      {/* Engraved Reference Key Plaque */}
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border border-gold/45 bg-[#1B0409]/95 px-5 py-4">
                        <div>
                          <p className="font-ui text-[8px] tracking-[0.3em] text-cream/55 uppercase">
                            {confirmed.track === "HOSPITALITY"
                              ? "Trade Concierge Reference"
                              : "Private 48-Hr Dispatch Key"}
                          </p>
                          <p className="mt-1 font-ui text-lg font-semibold tracking-[0.24em] text-gold-light">
                            {confirmed.referenceCode}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyCode}
                          className="inline-flex cursor-pointer items-center gap-2 border border-gold/50 px-4 py-2 font-ui text-[9px] font-semibold tracking-[0.26em] text-gold-light uppercase transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Key</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-5">
                      <span className="font-ui text-[8.5px] tracking-[0.26em] text-cream/55 uppercase">
                        House of BB · Bumble  ·  Debuting 2027
                      </span>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 font-ui text-[9px] tracking-[0.26em] text-cream/70 uppercase transition-colors hover:text-gold-light"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>New Entry</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
