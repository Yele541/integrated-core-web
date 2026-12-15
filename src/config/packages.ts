export interface NfcPackage {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  priceZmw: number;
  priceUsd: number;
  billingNote: string;
  featured?: boolean;
  features: string[];
  specs: string[];
  whatsappMessage: string;
  whatsappText: string;
}

export interface HardwareSpec {
  finish: string;
  chip: string;
  durability: string;
  bestFor: string;
}

export interface PackageComparisonRow {
  feature: string;
  solo: string;
  sme: string;
  corporate: string;
}

export const nfcPackages: NfcPackage[] = [
  {
    id: "solo-executive",
    name: "Solo Executive",
    tagline: "For founders, consultants, and sales professionals.",
    priceZmw: 650,
    priceUsd: 25,
    billingNote: "One-time card + 1st year cloud profile included",
    features: [
      "1x Custom Matte Obsidian PVC NFC Card (NTAG215)",
      "Laser-printed name, role & Integrated Core QR fallback",
      "Hosted digital vCard, WhatsApp & social links page",
      "Edit contact details remotely anytime (no reprinting)",
      "Same-day encoding & Ndola / Copperbelt dispatch",
    ],
    specs: [
      "NXP NTAG215 chip (504 bytes encrypted NDEF)",
      "Waterproof matte UV-printed PVC + QR backup",
      "Instant iOS & Android tap (no app required)",
    ],
    whatsappMessage:
      "Hello Integrated Core Limited, I'd like to order the Solo Executive NFC Card package (ZMW 650).",
    whatsappText:
      "Hello Integrated Core Limited, I'd like to order the Solo Executive NFC Card package (ZMW 650).",
  },
  {
    id: "sme-growth",
    name: "SME Growth Pack",
    badge: "MOST POPULAR",
    tagline: "Complete tap-to-engage kit for shops, cafes, and growing teams.",
    priceZmw: 2400,
    priceUsd: 90,
    billingNote: "Includes 3 staff cards + 1 counter stand",
    featured: true,
    features: [
      "3x Custom Branded Staff NFC Business Cards",
      "1x Weighted Acrylic NFC Countertop Review & Menu Stand",
      "Airtel / MTN Mobile Money payment & catalog quick-links",
      "1-tap Google Business Review & loyalty stamp page",
      "Central team dashboard + tap analytics",
    ],
    specs: [
      "3x NTAG215 staff cards + 1x NTAG213 acrylic counter stand",
      "Airtel Money, MTN MoMo & Google Review deep-links",
      "Multi-user cloud portal with real-time link editing",
    ],
    whatsappMessage:
      "Hello Integrated Core Limited, I'd like to order the SME Growth Pack (3 cards + 1 counter stand - ZMW 2,400).",
    whatsappText:
      "Hello Integrated Core Limited, I'd like to order the SME Growth Pack (3 cards + 1 counter stand - ZMW 2,400).",
  },
  {
    id: "corporate-fleet",
    name: "Corporate & Security Fleet",
    tagline: "For companies needing 15+ team cards or door access integration.",
    priceZmw: 6800,
    priceUsd: 250,
    billingNote: "Starting batch for 15 staff credentials",
    features: [
      "15x Dual-Interface Cards (DESFire EV3 Access + NTAG Profile)",
      "Compatible with ICL CORE-ACCESS door & attendance readers",
      "Bulk CSV employee onboarding & instant card revocation",
      "Custom metallic or brushed matte finish options",
      "Dedicated onboarding engineer in Ndola & Copperbelt",
    ],
    specs: [
      "Dual-chip MIFARE DESFire EV3 (AES-128) + NTAG215",
      "Works with ICL offline-resilient door & gate controllers",
      "Bulk CSV provisioning & instant credential revocation",
    ],
    whatsappMessage:
      "Hello Integrated Core Limited, we would like a quote for the Corporate & Security Fleet NFC package (15+ cards).",
    whatsappText:
      "Hello Integrated Core Limited, we would like a quote for the Corporate & Security Fleet NFC package (15+ cards).",
  },
];

export const hardwareSpecs: HardwareSpec[] = [
  {
    finish: "Matte Obsidian PVC",
    chip: "NXP NTAG215 (504 Bytes)",
    durability: "Waterproof, scratch-resistant matte lamination",
    bestFor: "Executive cards & daily sales teams",
  },
  {
    finish: "Brushed Anodized Metal",
    chip: "NXP NTAG215 Hybrid Core",
    durability: "Laser-engraved stainless steel / aluminum",
    bestFor: "C-suite executives & VIP client gifts",
  },
  {
    finish: "Acrylic Counter Stand",
    chip: "NTAG213 + High-Contrast QR",
    durability: "Heavy-base tabletop display for POS counters",
    bestFor: "Restaurants, salons, clinics & retail shops",
  },
  {
    finish: "Dual-Chip Security Badge",
    chip: "MIFARE DESFire EV3 + NTAG",
    durability: "AES-128 encrypted sector authentication",
    bestFor: "Office doors, attendance clocks & mining gates",
  },
];

export const packageComparisonRows: PackageComparisonRow[] = [
  {
    feature: "Included Hardware",
    solo: "1x Matte PVC Card",
    sme: "3x Staff Cards + 1x Counter Stand",
    corporate: "15x Dual-Chip Access + Profile Badges",
  },
  {
    feature: "NFC Chip Architecture",
    solo: "NXP NTAG215 (504B)",
    sme: "NTAG215 + NTAG213 Stand",
    corporate: "MIFARE DESFire EV3 + NTAG215",
  },
  {
    feature: "Cloud Profile & Link Edits",
    solo: "1st Year Included",
    sme: "Team Dashboard Included",
    corporate: "Enterprise Admin + CSV Bulk Sync",
  },
  {
    feature: "Mobile Money & Review Links",
    solo: "Included",
    sme: "Included + POS Stand Trigger",
    corporate: "Custom Directory & Portal",
  },
  {
    feature: "Door & Gate Access Control",
    solo: "—",
    sme: "Optional Add-On",
    corporate: "Native ICL CORE-ACCESS Ready",
  },
];