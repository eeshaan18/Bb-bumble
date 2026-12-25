export type CampaignStage =
  | "CHAPTER_1_WORLD"   // 15 Jan: Heritage & Crest Lore only (Zero Cans)
  | "CHAPTER_1_LEDGER"  // 1 Feb: Royal Ledger & Monogram Wax Seal live
  | "CHAPTER_2_REVEAL"  // 15 Feb: 3D Dual-Can Showcase unlocked
  | "CHAPTER_4_DROP";   // April: 48-hr Private Drop & Checkout live

export const CAMPAIGN_STAGE: CampaignStage =
  (process.env.NEXT_PUBLIC_CAMPAIGN_STAGE as CampaignStage) ||
  "CHAPTER_1_WORLD";

export const FEATURES = {
  showLedger:
    CAMPAIGN_STAGE === "CHAPTER_1_LEDGER" ||
    CAMPAIGN_STAGE === "CHAPTER_2_REVEAL" ||
    CAMPAIGN_STAGE === "CHAPTER_4_DROP",
  show3DCans:
    CAMPAIGN_STAGE === "CHAPTER_2_REVEAL" ||
    CAMPAIGN_STAGE === "CHAPTER_4_DROP",
  enableCheckout: CAMPAIGN_STAGE === "CHAPTER_4_DROP",
};
