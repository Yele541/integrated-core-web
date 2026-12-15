export interface WhatsAppPartner {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneNumber: string; // digits only with country code (260...)
}

export interface BusinessVertical {
  slug: string;
  code: string;
  icon: "shield" | "nfc" | "sprout" | "hardhat";
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
}

export const siteConfig = {
  name: "Integrated Core Limited",
  shortName: "ICL",
  domain: "integratedcoreltd.co.zm",
  tagline: "Offline-First Systems, NFC Hardware & Industrial Telemetry",
  description:
    "Ndola-based engineering firm building encrypted NFC access control, smart SME tap cards, solar farm telemetry, and offline-first industrial software across Zambia.",
  url: "https://integratedcoreltd.co.zm",
  location: "Ndola, Copperbelt Province, Zambia",

  email: "integratedcorelimited@gmail.com",

  // Primary fallback number for general buttons
  whatsappNumber: "260975821604",

  // Dual WhatsApp Business Desk (Co-Founders)
  whatsappPartners: [
    {
      name: "Yeletsani Tembo",
      role: "Co-Founder · Technical & Systems Desk",
      phoneDisplay: "+260 975 821 604",
      phoneNumber: "260975821604",
    },
    {
      name: "Taonga Chisanyi",
      role: "Co-Founder · Operations & Client Desk",
      phoneDisplay: "+260 974 790 352",
      phoneNumber: "260974790352",
    },
  ] as WhatsAppPartner[],

  navLinks: [
    { label: "Solutions", href: "/#verticals" },
    { label: "NFC Packages", href: "/nfc-packages" },
    { label: "Leadership", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  verticals: [
    {
      slug: "nfc-security",
      code: "CORE-ACCESS",
      icon: "shield",
      title: "Business Security & NFC Access",
      shortTitle: "NFC Access Security",
      tagline:
        "Encrypted DESFire EV3 door access, shift attendance logs, and battery-backed controllers built for load shedding.",
      summary:
        "Cryptographic NFC door controllers with UPS battery autonomy, local offline event caching, and automated HR payroll exports.",
      description:
        "Cryptographic NFC door controllers with UPS battery autonomy, local offline event caching, and automated HR payroll exports.",
      highlights: [
        "Anti-cloning MIFARE DESFire EV3 cards & wall readers",
        "8–12 hr UPS battery backup with local SQLite event logs",
        "Automated shift attendance & late-arrival payroll reports",
      ],
    },
    {
      slug: "sme-nfc-cards",
      code: "CORE-TAP",
      icon: "nfc",
      title: "Small Business NFC Tap Cards",
      shortTitle: "SME NFC Tap Cards",
      tagline:
        "Smart NFC business cards and acrylic counter stands linked to editable cloud profiles, WhatsApp, and Mobile Money.",
      summary:
        "Durable matte PVC, metal, and tabletop NFC hardware connected to fast-loading cloud vCards, digital menus, and MoMo payment links.",
      description:
        "Durable matte PVC, metal, and tabletop NFC hardware connected to fast-loading cloud vCards, digital menus, and MoMo payment links.",
      highlights: [
        "Custom-printed NTAG215 cards & POS review counter stands",
        "Instant contact save, WhatsApp chat & Airtel/MTN MoMo links",
        "Update links anytime remotely without reprinting cards",
      ],
    },
    {
      slug: "agritech",
      code: "CORE-FIELD",
      icon: "sprout",
      title: "Agriculture Engineering & Telemetry",
      shortTitle: "AgriTech Telemetry",
      tagline:
        "Solar borehole pump automation, soil moisture sensors, and NFC-tagged outgrower harvest aggregation.",
      summary:
        "LoRaWAN and GSM field telemetry nodes with automated solar pump controls and offline Android crop collection apps.",
      description:
        "LoRaWAN and GSM field telemetry nodes with automated solar pump controls and offline Android crop collection apps.",
      highlights: [
        "Automated solar pump & reservoir float threshold controls",
        "Real-time soil moisture, tank level & SMS/WhatsApp fault alerts",
        "Offline NFC farmer ID & weighbridge collection tracking",
      ],
    },
    {
      slug: "mining-ops",
      code: "CORE-MINE",
      icon: "hardhat",
      title: "Mining & Industrial Contractor IT",
      shortTitle: "Mining & Industrial IT",
      tagline:
        "Offline-first HSE induction verification, heavy machinery pre-start logs, and local-content vendor portals.",
      summary:
        "Rugged NFC/RFID gate verification and compliance portals engineered for Copperbelt and North-Western mining contractors.",
      description:
        "Rugged NFC/RFID gate verification and compliance portals engineered for Copperbelt and North-Western mining contractors.",
      highlights: [
        "Offline NFC/RFID worker medical & safety clearance checks",
        "Machine-mounted NFC pre-shift safety & diesel hour logs",
        "Central PACRA/ZRA/NAPSA local-content compliance tracking",
      ],
    },
  ] as BusinessVertical[],
};

export function getWhatsAppUrl(
  message = "Hello Integrated Core Limited, I would like to inquire about your solutions.",
  phoneNumber = siteConfig.whatsappNumber
) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}