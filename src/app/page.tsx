import RoyalEntrance from "@/components/RoyalEntrance";
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import CrestLoreSection from "@/components/CrestLoreSection";
import CollectionSection from "@/components/CollectionSection";
import RoyalLedgerForm from "@/components/RoyalLedgerForm";
import RoyalFooter from "@/components/RoyalFooter";

export default function HomePage() {
  return (
    <RoyalEntrance>
      <main>
        {/* 01 · Hero — Sirmour Palace Terrace */}
        <HeroSection />

        {/* 02 · Our Philosophy — The 4 PM Royal Study */}
        <ManifestoSection />

        {/* 03 · Decode The Crest — Four Royal Palace Chambers */}
        <CrestLoreSection />

        {/* 04 · The Two Pours — Sculptural Day-vs-Dusk Diptych */}
        <CollectionSection />

        {/* 05 · The Sommelier Horology Dial & Dual-Track Private Vault */}
        <RoyalLedgerForm />
      </main>

      {/* Moonlit Sirmour Palace Footer */}
      <RoyalFooter />
    </RoyalEntrance>
  );
}
