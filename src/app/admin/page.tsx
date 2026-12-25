"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";

interface VaultEntry {
  id: string;
  registry_number: number;
  track: "COLLECTOR" | "HOSPITALITY";
  full_name: string;
  email: string;
  city: string;
  whatsapp: string | null;
  ritual_hour: string | null;
  prescribed_pour: string | null;
  chest_size: string | null;
  venue_name: string | null;
  venue_type: string | null;
  role_title: string | null;
  reference_code: string;
  created_at: string;
}

type TrackFilter = "ALL" | "COLLECTOR" | "HOSPITALITY";

const CREST_LOGO = "/brand/BB logo 2.webp";
const VAULT_BG = "/brand/ledger-vault.webp";

function formatIST(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsv(val: string | number | null | undefined) {
  const str = String(val ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildWhatsAppUrl(entry: VaultEntry): string | null {
  if (!entry.whatsapp) return null;
  const digits = entry.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const firstName = entry.full_name.trim().split(/\s+/)[0] || "there";
  const text =
    entry.track === "HOSPITALITY"
      ? `Greetings ${firstName}, reaching out from the House of BB · Bumble Private Concierge regarding the velvet trade tasting kit for ${entry.venue_name || "your property"} (Ref: ${entry.reference_code}).`
      : `Greetings ${firstName}, reaching out from the House of BB · Bumble regarding your Early Access allocation (Key: ${entry.reference_code}).`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

function RoyalStar({
  className = "h-3 w-3 text-gold-light",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1L14 9.5L22 12L14 14.5L12 23L10 14.5L2 12L10 9.5L12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function AdminVaultPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<"postgres" | "preview">(
    "postgres"
  );
  const [entries, setEntries] = useState<VaultEntry[]>([]);

  const [filter, setFilter] = useState<TrackFilter>("ALL");
  const [cityFilter, setCityFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchLeads = async (pass: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pass }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Access denied.");
        setUnlocked(false);
        return;
      }
      setEntries(data.entries || []);
      setStorageMode(data.storageMode || "postgres");
      setUnlocked(true);
    } catch {
      setError("Network error while connecting to the Vault.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads(password);
  };

  const handleLock = () => {
    setUnlocked(false);
    setPassword("");
    setEntries([]);
    setConfirmDeleteId(null);
  };

  const handleCopyRef = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleDeleteEntry = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      setTimeout(() => {
        setConfirmDeleteId((curr) => (curr === id ? null : curr));
      }, 4000);
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, id }),
      });
      if (res.ok) {
        setEntries((prev) => prev.filter((item) => item.id !== id));
      }
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  const cities = useMemo(() => {
    const map = new Map<string, string>();
    entries.forEach((e) => {
      const trimmed = e.city.trim();
      if (trimmed) {
        const key = trimmed.toLowerCase();
        if (!map.has(key)) map.set(key, trimmed);
      }
    });
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, [entries]);

  const analytics = useMemo(() => {
    const collectors = entries.filter((e) => e.track === "COLLECTOR");
    const hospitality = entries.filter((e) => e.track === "HOSPITALITY");

    const reservedCans = collectors.reduce((acc, item) => {
      return acc + (item.chest_size === "SOVEREIGN_12" ? 12 : 6);
    }, 0);

    let collagen = 0;
    let energy = 0;
    let dual = 0;

    collectors.forEach((item) => {
      const pour = (item.prescribed_pour || "").toLowerCase();
      if (pour.includes("collagen")) collagen += 1;
      else if (pour.includes("energy")) energy += 1;
      else dual += 1;
    });

    const collectorTotal = collectors.length || 1;

    return {
      total: entries.length,
      collectors: collectors.length,
      hospitality: hospitality.length,
      reservedCans,
      uniqueCities: cities.length,
      collagen,
      energy,
      dual,
      collagenPct: collectors.length
        ? Math.round((collagen / collectorTotal) * 100)
        : 0,
      energyPct: collectors.length
        ? Math.round((energy / collectorTotal) * 100)
        : 0,
      dualPct: collectors.length
        ? Math.round((dual / collectorTotal) * 100)
        : 0,
    };
  }, [entries, cities.length]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (filter !== "ALL" && item.track !== filter) return false;
      if (
        cityFilter !== "ALL" &&
        item.city.trim().toLowerCase() !== cityFilter.toLowerCase()
      ) {
        return false;
      }
      if (!q) return true;
      return [
        item.full_name,
        item.email,
        item.city,
        item.whatsapp,
        item.venue_name,
        item.venue_type,
        item.prescribed_pour,
        item.reference_code,
      ]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q));
    });
  }, [entries, filter, cityFilter, query]);

  const handleExportCsv = () => {
    const headers = [
      "Registry No",
      "Track",
      "Full Name",
      "Email",
      "WhatsApp",
      "City",
      "Prescribed Pour",
      "Chest Size",
      "Venue Name",
      "Venue Type",
      "Role",
      "Reference Code",
      "Submitted At (IST)",
    ];

    const rows = filteredEntries.map((e) =>
      [
        String(e.registry_number).padStart(4, "0"),
        e.track,
        e.full_name,
        e.email,
        e.whatsapp || "",
        e.city,
        e.prescribed_pour || "",
        e.chest_size === "SOVEREIGN_12"
          ? "12-Can Sovereign Chest"
          : e.chest_size === "DISCOVERY_6"
          ? "6-Can Discovery Box"
          : "",
        e.venue_name || "",
        e.venue_type || "",
        e.role_title || "",
        e.reference_code,
        formatIST(e.created_at),
      ]
        .map(escapeCsv)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `BB-Bumble-Early-Access-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  /* ===================================================================== */
  /* 1. LOCKED STATE — PALACE VAULT GATE                                   */
  /* ===================================================================== */
  if (!unlocked) {
    return (
      <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0E0105] px-6 py-12 text-cream">
        {/* Full-Bleed Archival Palace Chamber Backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={VAULT_BG}
            alt="House of BB Bumble Early Access"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 68% at 50% 45%, rgba(20,3,8,0.62) 0%, rgba(14,2,6,0.88) 60%, rgba(9,1,3,0.97) 100%)",
            }}
          />
          <div className="absolute top-1/2 left-1/2 h-[420px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.12)_0%,transparent_70%)] blur-2xl" />
        </div>

        {/* Top Return Link */}
        <div className="relative z-10 mb-8 flex w-full max-w-md items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-ui text-[8.5px] font-medium tracking-[0.3em] text-cream/65 uppercase transition-colors hover:text-gold-light"
          >
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            <span>Home</span>
          </Link>
          <span className="font-ui text-[8px] tracking-[0.3em] text-gold-light/70 uppercase">
            Sovereign Registry
          </span>
        </div>

        {/* Double-Framed Palace Vault Gate */}
        <div className="relative z-10 w-full max-w-md border border-gold/45 bg-[#130207]/78 p-[5px] shadow-[0_38px_110px_rgba(0,0,0,0.9)] backdrop-blur-md">
          <div className="relative border border-gold/22 px-7 pt-9 pb-8 sm:px-10 sm:pt-10 sm:pb-9">
            {/* Mitered Antique-Gold Corner Brackets */}
            <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-gold-light/75" />
            <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-gold-light/75" />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-gold-light/75" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-gold-light/75" />

            {/* Official Crest & Ornamental Divider */}
            <div className="flex flex-col items-center text-center">
              <img
                src={CREST_LOGO}
                alt="BB Bumble Royal Crest"
                className="h-20 w-auto object-contain mix-blend-screen contrast-125 brightness-110"
              />

              <div className="mt-4 flex w-full items-center justify-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/55" />
                <RoyalStar className="h-2.5 w-2.5 text-gold-light" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/55" />
              </div>

              <p className="mt-4 font-ui text-[8.5px] font-semibold tracking-[0.42em] text-gold-light uppercase">
                House of BB · Bumble
              </p>
              <h1 className="mt-2 font-display text-4xl font-normal tracking-[0.01em] text-cream">
                Early{" "}
                <span className="text-gold-foil italic font-medium">Access</span>
              </h1>
              <p className="mt-2.5 max-w-xs font-body text-xs leading-relaxed text-cream/68">
                Present the House access key to inspect Collector allocations
                and Hospitality trade requests.
              </p>
            </div>

            <form onSubmit={handleLogin} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="admin-pass"
                  className="block font-ui text-[8.5px] font-semibold tracking-[0.32em] text-gold-light/90 uppercase"
                >
                  Vault Access Key
                </label>
                <div className="relative mt-2">
                  <input
                    id="admin-pass"
                    type={showPassword ? "text" : "password"}
                    required
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter House key"
                    className="w-full border-b border-gold/40 bg-transparent pr-10 pb-2.5 font-display text-xl tracking-[0.08em] text-cream placeholder:text-cream/28 focus:border-gold-light focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide key" : "Show key"}
                    className="absolute right-0 bottom-2.5 cursor-pointer text-gold-light/65 transition-colors hover:text-gold-light"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="border-l-2 border-gold bg-burgundy/75 px-3.5 py-2.5 font-body text-xs text-cream">
                  {error}
                </p>
              )}

              {/* Double-Bordered Luxury Submit Trigger */}
              <button
                type="submit"
                disabled={loading}
                className="group relative inline-flex w-full cursor-pointer items-center justify-center border border-gold/85 bg-[#1B0409] p-[3px] shadow-[0_14px_34px_rgba(0,0,0,0.75)] transition-all duration-400 hover:border-gold-light disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden border border-gold/40 bg-gradient-to-b from-gold-light via-gold to-[#A8823D] py-3 font-ui text-[9.5px] font-semibold tracking-[0.32em] text-burgundy-deep uppercase transition-colors duration-400 group-hover:text-cream">
                  <span className="absolute inset-0 translate-y-full bg-burgundy-deep transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
                  <span className="relative z-10">
                    {loading ? "Unsealing..." : "Unlock Early Access"}
                  </span>
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Colophon */}
        <p className="relative z-10 mt-8 font-ui text-[8px] tracking-[0.3em] text-cream/40 uppercase">
          © 2027 House of BB · Bumble  ·  Internal Concierge
        </p>
      </main>
    );
  }

  /* ===================================================================== */
  /* 2. UNLOCKED STATE — THE SOVEREIGN REGISTRY COMMAND CHAMBER            */
  /* ===================================================================== */
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0E0105] text-cream">
      {/* Subtle Atmospheric Palace Backdrop Across Top Horizon */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <img
          src={VAULT_BG}
          alt=""
          className="h-full w-full object-cover object-top opacity-[0.18]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,2,6,0.72) 0%, rgba(14,1,5,0.94) 48%, rgba(10,1,4,0.98) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-7 pb-14 sm:px-10 lg:px-14">
        {/* TOP ARCHITECTURAL HOUSE BAR */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/22 pb-5">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="group flex items-center gap-3 focus:outline-none"
              title="Return to BB Bumble Home"
            >
              <img
                src={CREST_LOGO}
                alt="BB Bumble Royal Crest"
                className="h-11 w-auto object-contain mix-blend-screen contrast-125 brightness-110 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-lg font-medium tracking-[0.16em] text-gold-light uppercase sm:text-xl">
                BB · Bumble
              </span>
            </Link>

            <span className="hidden h-5 w-px bg-gold/25 sm:block" />

            <div className="hidden items-center gap-2 sm:flex">
              <span
                className={`h-2 w-2 rounded-full ${
                  storageMode === "postgres"
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]"
                    : "bg-amber-400"
                }`}
              />
              <span className="font-ui text-[8px] font-semibold tracking-[0.28em] text-gold-light/85 uppercase">
                {storageMode === "postgres" ? "Live Sync" : "Preview Mode"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-gold/28 bg-[#160308]/80 px-3.5 py-2 font-ui text-[8.5px] font-medium tracking-[0.26em] text-cream/80 uppercase transition-colors hover:border-gold/65 hover:text-gold-light"
            >
              <span>Live Flagship</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex cursor-pointer items-center gap-2 border border-gold/28 bg-[#160308]/80 px-3.5 py-2 font-ui text-[8.5px] font-medium tracking-[0.26em] text-cream/70 uppercase transition-colors hover:border-gold/65 hover:text-cream"
            >
              <Lock className="h-3 w-3" />
              <span>Seal Vault</span>
            </button>
          </div>
        </header>

        {/* CHAPTER HEADING & PRIMARY ACTIONS */}
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <RoyalStar className="h-2.5 w-2.5 text-gold-light" />
              <p className="font-ui text-[9px] font-semibold tracking-[0.4em] text-gold-light uppercase">
                Sovereign Registry  ·  2027
              </p>
            </div>
            <h1 className="mt-2 font-display text-4xl font-normal tracking-[0.01em] text-cream sm:text-5xl">
              Early{" "}
              <span className="text-gold-foil italic font-medium">Access</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fetchLeads(password)}
              disabled={loading}
              className="inline-flex cursor-pointer items-center gap-2 border border-gold/40 bg-[#180308]/85 px-4 py-2.5 font-ui text-[9px] font-semibold tracking-[0.26em] text-gold-light uppercase backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Sync Vault</span>
            </button>

            {/* Double-Bordered Luxury CSV Export Button */}
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredEntries.length === 0}
              className="group relative inline-flex cursor-pointer items-center justify-center border border-gold/80 bg-[#1B0409] p-[2.5px] transition-all hover:border-gold-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="inline-flex items-center gap-2 bg-gradient-to-b from-gold-light via-gold to-[#A8823D] px-5 py-2 font-ui text-[9px] font-semibold tracking-[0.26em] text-burgundy-deep uppercase transition-colors group-hover:from-cream group-hover:to-cream">
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV ({filteredEntries.length})</span>
              </span>
            </button>
          </div>
        </div>

        {/* PREVIEW WARNING (ONLY IF DB NOT CONNECTED) */}
        {storageMode === "preview" && (
          <div className="mt-6 border border-gold/45 bg-burgundy/55 px-5 py-3.5 font-body text-sm text-cream">
            <strong className="text-gold-light">Preview Mode Active:</strong> Add{" "}
            <code className="text-gold-light">DATABASE_URL</code> in{" "}
            <code>.env.local</code> and Vercel Environment Variables to store
            live PostgreSQL entries.
          </div>
        )}

        {/* 4 EXECUTIVE INTELLIGENCE PLAQUES */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Total Registry */}
          <div className="relative border border-gold/30 bg-[#150207]/78 p-5 backdrop-blur-md">
            <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-gold/60" />
            <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-gold/60" />
            <p className="font-ui text-[8px] font-semibold tracking-[0.32em] text-gold-light/85 uppercase">
              Total Entries
            </p>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="font-display text-4xl font-medium text-cream">
                {analytics.total}
              </p>
              <span className="font-ui text-[8px] tracking-[0.22em] text-cream/55 uppercase">
                {analytics.uniqueCities}{" "}
                {analytics.uniqueCities === 1 ? "City" : "Cities"}
              </span>
            </div>
          </div>

          {/* Card 2: Collectors + Projected Can Volume */}
          <div className="relative border border-gold/30 bg-[#150207]/78 p-5 backdrop-blur-md">
            <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-gold/60" />
            <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-gold/60" />
            <p className="font-ui text-[8px] font-semibold tracking-[0.32em] text-gold-light/85 uppercase">
              I · Private Collectors
            </p>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="font-display text-4xl font-medium text-cream">
                {analytics.collectors}
              </p>
              <span className="font-display text-sm italic text-gold-light">
                {analytics.reservedCans} Cans Forecast
              </span>
            </div>
          </div>

          {/* Card 3: Luxury Hospitality / B2B */}
          <div className="relative border border-gold/30 bg-[#150207]/78 p-5 backdrop-blur-md">
            <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-gold/60" />
            <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-gold/60" />
            <p className="font-ui text-[8px] font-semibold tracking-[0.32em] text-gold-light/85 uppercase">
              II · Hotels & Lounges
            </p>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="font-display text-4xl font-medium text-cream">
                {analytics.hospitality}
              </p>
              <span className="font-ui text-[8px] tracking-[0.22em] text-cream/55 uppercase">
                Trade Kits Queued
              </span>
            </div>
          </div>

          {/* Card 4: Live Pour Demand Split */}
          <div className="relative border border-gold/30 bg-[#150207]/78 p-5 backdrop-blur-md">
            <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-gold/60" />
            <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-gold/60" />
            <p className="font-ui text-[8px] font-semibold tracking-[0.32em] text-gold-light/85 uppercase">
              Collector Pour Split
            </p>
            <div className="mt-3.5 flex h-2 w-full overflow-hidden border border-gold/25 bg-[#1E050C]">
              {analytics.collectors > 0 ? (
                <>
                  <div
                    style={{ width: `${analytics.collagenPct}%` }}
                    className="bg-[#EFE6D8] transition-all duration-500"
                    title={`Collagen: ${analytics.collagen}`}
                  />
                  <div
                    style={{ width: `${analytics.energyPct}%` }}
                    className="bg-[#8A1C37] transition-all duration-500"
                    title={`Clean Energy: ${analytics.energy}`}
                  />
                  <div
                    style={{ width: `${analytics.dualPct}%` }}
                    className="bg-gold transition-all duration-500"
                    title={`Dual Flight: ${analytics.dual}`}
                  />
                </>
              ) : (
                <div className="w-full bg-gold/10" />
              )}
            </div>
            <div className="mt-2.5 flex items-center justify-between font-ui text-[7.5px] tracking-[0.18em] text-cream/70 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EFE6D8]" />
                Cream {analytics.collagen}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8A1C37]" />
                Energy {analytics.energy}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Dual {analytics.dual}
              </span>
            </div>
          </div>
        </section>

        {/* FILTER, CITY SELECTOR & SEARCH CONSOLE */}
        <section className="mt-7 flex flex-col justify-between gap-4 border border-gold/25 bg-[#150207]/75 p-3.5 backdrop-blur-md lg:flex-row lg:items-center">
          {/* Track Switcher */}
          <div className="inline-flex flex-wrap border border-gold/28 bg-[#100105] p-1">
            {(
              [
                { id: "ALL", label: "All Entries", count: analytics.total },
                {
                  id: "COLLECTOR",
                  label: "Collectors",
                  count: analytics.collectors,
                },
                {
                  id: "HOSPITALITY",
                  label: "Hotels & Lounges",
                  count: analytics.hospitality,
                },
              ] as { id: TrackFilter; label: string; count: number }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 px-4 py-2 font-ui text-[8.5px] font-semibold tracking-[0.24em] uppercase transition-colors ${
                  filter === tab.id
                    ? "bg-gradient-to-b from-gold-light via-gold to-[#A8823D] text-burgundy-deep"
                    : "text-cream/65 hover:text-gold-light"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[8px] ${
                    filter === tab.id ? "text-burgundy-deep/80" : "text-gold/70"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* City Dropdown + Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {cities.length > 0 && (
              <select
                aria-label="Filter by city"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="cursor-pointer border border-gold/30 bg-[#100105] px-3.5 py-2.5 font-ui text-[8.5px] font-semibold tracking-[0.22em] text-cream uppercase focus:border-gold-light focus:outline-none"
              >
                <option value="ALL">All Cities ({cities.length})</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-gold-light/70" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guest, venue, city, key..."
                className="w-full border border-gold/30 bg-[#100105] py-2.5 pr-4 pl-10 font-body text-sm text-cream placeholder:text-cream/35 focus:border-gold-light focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* ARCHIVAL LEDGER TABLE */}
        <section className="relative mt-5 border border-gold/30 bg-[#140207]/82 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-md">
          <span className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-gold-light/55" />
          <span className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-gold-light/55" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-gold-light/55" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-gold-light/55" />

          {filteredEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/55" />
                <RoyalStar className="h-3.5 w-3.5 text-gold-light" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/55" />
              </div>
              <p className="mt-5 font-display text-3xl italic text-cream/85">
                {entries.length === 0
                  ? "Early Access awaits its first inscription."
                  : "No entries match your current filter."}
              </p>
              <p className="mt-2 max-w-md font-ui text-[8.5px] leading-relaxed tracking-[0.28em] text-cream/48 uppercase">
                {entries.length === 0
                  ? "Submit a Collector or Hospitality entry on the landing page to watch live entries sync here"
                  : "Clear your search or city filter to inspect the complete registry"}
              </p>
              {entries.length === 0 && (
                <Link
                  href="/#ledger"
                  target="_blank"
                  className="mt-6 inline-flex items-center gap-2 border border-gold/55 bg-[#1B0409] px-5 py-2.5 font-ui text-[8.5px] font-semibold tracking-[0.28em] text-gold-light uppercase transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                >
                  <span>Open Early Access Form</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1040px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gold/25 bg-[#1B040A]/90 font-ui text-[8px] font-semibold tracking-[0.28em] text-gold-light uppercase">
                    <th className="px-5 py-4">No.</th>
                    <th className="px-4 py-4">Track</th>
                    <th className="px-4 py-4">Guest & Contact</th>
                    <th className="px-4 py-4">City</th>
                    <th className="px-4 py-4">Allocation / Property</th>
                    <th className="px-4 py-4">Reference Key</th>
                    <th className="px-4 py-4">Recorded (IST)</th>
                    <th className="px-5 py-4 text-right">Concierge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15 font-body text-sm">
                  {filteredEntries.map((row) => {
                    const waUrl = buildWhatsAppUrl(row);
                    const isCopied = copiedId === row.id;
                    const isConfirmingDel = confirmDeleteId === row.id;

                    return (
                      <tr
                        key={row.id}
                        className="group transition-colors hover:bg-gold/[0.045]"
                      >
                        <td className="px-5 py-4 font-display text-lg italic text-gold-light">
                          #{String(row.registry_number).padStart(4, "0")}
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-block border px-2.5 py-1 font-ui text-[7.5px] font-semibold tracking-[0.22em] uppercase ${
                              row.track === "HOSPITALITY"
                                ? "border-gold/60 bg-gold/15 text-gold-light"
                                : "border-cream/25 bg-cream/[0.06] text-cream/90"
                            }`}
                          >
                            {row.track === "HOSPITALITY"
                              ? "Hospitality"
                              : "Collector"}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <p className="font-display text-lg leading-snug text-cream">
                            {row.full_name}
                          </p>
                          <p className="text-xs text-cream/65">{row.email}</p>
                          {row.whatsapp && (
                            <p className="mt-0.5 text-xs text-gold-light/85">
                              {row.whatsapp}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-4 font-body text-sm text-cream/85">
                          {row.city}
                        </td>

                        <td className="px-4 py-4">
                          {row.track === "HOSPITALITY" ? (
                            <div>
                              <p className="font-display text-lg leading-snug text-cream">
                                {row.venue_name}
                              </p>
                              <p className="font-ui text-[8px] tracking-[0.2em] text-gold-light/80 uppercase">
                                {row.venue_type}
                                {row.role_title ? ` · ${row.role_title}` : ""}
                              </p>
                            </div>
                          ) : (
                            <div>
                              <p className="font-display text-lg leading-snug text-cream">
                                {row.prescribed_pour || "Early Access"}
                              </p>
                              <p className="font-ui text-[8px] tracking-[0.2em] text-gold-light/80 uppercase">
                                {row.chest_size === "SOVEREIGN_12"
                                  ? "12-Can Sovereign Chest"
                                  : "6-Can Discovery Box"}
                              </p>
                            </div>
                          )}
                        </td>

                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyRef(row.id, row.reference_code)
                            }
                            title="Copy Reference Key"
                            className="inline-flex cursor-pointer items-center gap-1.5 border border-gold/30 bg-[#1B0409]/80 px-2.5 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-gold-light transition-colors hover:border-gold hover:bg-gold/15"
                          >
                            <span>{row.reference_code}</span>
                            {isCopied ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-65" />
                            )}
                          </button>
                        </td>

                        <td className="px-4 py-4 text-xs whitespace-nowrap text-cream/62">
                          {formatIST(row.created_at)}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {waUrl && (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noreferrer"
                                title="Message on WhatsApp"
                                className="inline-flex h-8 w-8 items-center justify-center border border-gold/30 bg-[#180308] text-gold-light/85 transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                              </a>
                            )}

                            <a
                              href={`mailto:${row.email}?subject=${encodeURIComponent(
                                `House of BB · Bumble — ${row.reference_code}`
                              )}`}
                              title="Send Email"
                              className="inline-flex h-8 w-8 items-center justify-center border border-gold/30 bg-[#180308] text-gold-light/85 transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                            >
                              <Mail className="h-3.5 w-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleDeleteEntry(row.id)}
                              disabled={deletingId === row.id}
                              title={
                                isConfirmingDel
                                  ? "Click again to confirm delete"
                                  : "Remove entry"
                              }
                              className={`inline-flex h-8 cursor-pointer items-center justify-center border px-2 font-ui text-[8px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                                isConfirmingDel
                                  ? "border-red-400/80 bg-red-950/80 text-red-200"
                                  : "border-gold/22 bg-[#180308] text-cream/45 hover:border-red-400/60 hover:text-red-300"
                              }`}
                            >
                              {isConfirmingDel ? (
                                <span>Confirm?</span>
                              ) : (
                                <Trash2 className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* MATCHING ARCHITECTURAL COLOPHON */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/18 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-ui text-[8px] tracking-[0.28em] text-cream/45 uppercase">
            © 2027 House of BB · Bumble  ·  Sovereign Registry
          </p>
          <p className="font-ui text-[8px] tracking-[0.28em] text-cream/45 uppercase">
            Crafted by{" "}
            <a
              href="https://skds.in/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gold-light/85 underline decoration-gold/35 underline-offset-4 transition-colors hover:text-cream"
            >
              Shri Kishori Design Studio
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
