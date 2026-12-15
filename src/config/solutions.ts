export interface ArchitectureSpec {
  layer: string;
  title: string;
  details: string;
}

export interface SolutionDetail {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  zambianChallenge: string;
  iclApproach: string;
  architectureSpecs: ArchitectureSpec[];
  deliverables: string[];
  idealFor: string[];
  whatsappInquiry: string;
}

export const solutionsData: Record<string, SolutionDetail> = {
  "nfc-security": {
    slug: "nfc-security",
    code: "CORE-ACCESS",
    title: "Business Security & Encrypted NFC Access Control",
    shortTitle: "NFC Access Security",
    tagline:
      "Anti-cloning DESFire EV3 door controllers, shift attendance tracking, and battery-backed edge nodes built for continuous uptime.",
    overview:
      "Legacy RFID keycards use static serial numbers that can be cloned in seconds, and standard access panels go dark during grid outages. Integrated Core engineers cryptographic NFC access systems paired with UPS-backed edge controllers and real-time payroll attendance exports.",
    zambianChallenge:
      "Buddy-punching on manual logbooks, easily duplicated 125kHz proximity cards, and door controllers that fail or reset whenever power cuts occur.",
    iclApproach:
      "Mutual AES-128 authentication on MIFARE DESFire EV3 credentials, local SQLite event caching on battery-buffered controllers, and automated cloud sync to HR and payroll.",
    architectureSpecs: [
      {
        layer: "HARDWARE & CRYPTO",
        title: "MIFARE DESFire EV3 + Wall Readers",
        details:
          "Encrypted sector keys prevent badge cloning; supports physical cards, keyfobs, and authorized mobile NFC credentials.",
      },
      {
        layer: "EDGE RESILIENCE",
        title: "UPS-Backed Local Access Controller",
        details:
          "Stores up to 50,000 credentials and 100,000 tap logs locally on flash storage with 8–12 hour battery autonomy during load shedding.",
      },
      {
        layer: "CLOUD & PAYROLL",
        title: "Live Shift & Audit Dashboard",
        details:
          "Real-time entry/exit logs, department zone restrictions, late-arrival alerts, and one-click CSV/API exports for payroll processing.",
      },
    ],
    deliverables: [
      "Site security audit, door magnetic lock & reader installation",
      "Custom-printed encrypted staff NFC badges",
      "Admin web dashboard for instant card revocation & shift rules",
      "Local UPS backup integration & on-site staff training",
    ],
    idealFor: [
      "Corporate offices, clinics, and private schools in Lusaka & Copperbelt",
      "Warehouses, cold-storage facilities, and server rooms",
      "Multi-shift manufacturing plants needing accurate attendance logs",
    ],
    whatsappInquiry:
      "Hello Integrated Core Limited, I would like a quote for CORE-ACCESS (NFC Business Security & Attendance).",
  },

  "sme-nfc-cards": {
    slug: "sme-nfc-cards",
    code: "CORE-TAP",
    title: "Small Business NFC Cards & Smart Counter Stands",
    shortTitle: "SME NFC Tap Cards",
    tagline:
      "Turn every customer tap into a saved contact, WhatsApp chat, digital menu view, loyalty stamp, or mobile money payment.",
    overview:
      "Paper business cards get lost and static QR stickers look dated. Our dynamic NFC cards and acrylic counter stands connect directly to an ICL-managed cloud profile—letting SMEs update phone numbers, product catalogs, and payment links anytime without reprinting hardware.",
    zambianChallenge:
      "High recurring printing costs, friction in sharing mobile money numbers or product catalogs, and missed repeat visits from walk-in customers.",
    iclApproach:
      "High-durability matte black PVC or brushed metal cards encoded with ultra-short dynamic URLs (icore.zm/c/{id}) that load in under a second even on 3G connections.",
    architectureSpecs: [
      {
        layer: "NFC HARDWARE",
        title: "NTAG215 Matte Cards & Tabletop Stands",
        details:
          "Waterproof PVC, bamboo, or laser-engraved metal cards plus weighted counter stands with fallback QR codes for older phones.",
      },
      {
        layer: "DYNAMIC ROUTING",
        title: "Instant Cloud Profile & Link Switcher",
        details:
          "Change destination links remotely—switch between vCard contact save, WhatsApp catalog, PDF menu, or promotional landing pages.",
      },
      {
        layer: "GROWTH & PAYMENTS",
        title: "MoMo Links, Loyalty & Google Reviews",
        details:
          "Built-in tap analytics, Airtel/MTN Mobile Money payment shortcuts, digital stamp cards, and direct Google Business review prompts.",
      },
    ],
    deliverables: [
      "Custom-branded NFC business cards or retail counter stands",
      "Hosted mobile-first digital profile / menu landing page",
      "Direct WhatsApp & Mobile Money quick-action buttons",
      "Tap count & engagement analytics dashboard",
    ],
    idealFor: [
      "Executives, real estate agents, consultants, and sales teams",
      "Restaurants, cafes, salons, gyms, and retail boutiques",
      "Event exhibitors and hospitality venues",
    ],
    whatsappInquiry:
      "Hello Integrated Core Limited, I'd like to order SME NFC Cards or Counter Stands (CORE-TAP).",
  },

  agritech: {
    slug: "agritech",
    code: "CORE-FIELD",
    title: "Agriculture Engineering & Solar Farm Telemetry",
    shortTitle: "AgriTech Telemetry",
    tagline:
      "Automated solar pump controls, soil moisture telemetry, and NFC-tagged harvest aggregation for commercial and outgrower farms.",
    overview:
      "Farms across Zambia rely heavily on solar boreholes and distributed outgrower networks, yet most lack real-time visibility into tank levels, soil hydration, or field collection weights. We engineer ruggedized telemetry nodes and offline mobile tools tailored for rural connectivity.",
    zambianChallenge:
      "Dry-running solar pumps, manual borehole checks across large estates, and paper-based outgrower crop collection prone to weight disputes.",
    iclApproach:
      "Low-power LoRaWAN and GSM field controllers paired with solar-charged batteries and offline-capable Android aggregation apps using NFC farmer IDs.",
    architectureSpecs: [
      {
        layer: "FIELD SENSORS",
        title: "LoRaWAN & GSM Telemetry Nodes",
        details:
          "Industrial IP65 enclosures measuring tank water levels, soil moisture/EC, ambient weather, and irrigation line pressure.",
      },
      {
        layer: "ACTUATION & POWER",
        title: "Solar Pump & Valve Automation",
        details:
          "Automated pump start/stop based on reservoir float thresholds and solar inverter state, with SMS/WhatsApp fault alerts.",
      },
      {
        layer: "OUTGROWER OPS",
        title: "NFC Harvest & Weighbridge App",
        details:
          "Field agents tap a farmer's NFC card to log bag weights offline, calculate payout rates, and sync records once back in network range.",
      },
    ],
    deliverables: [
      "Field survey, sensor placement, and telemetry hardware installation",
      "Live farm operations dashboard (web & mobile)",
      "Automated SMS / WhatsApp alerts for tank lows or pump faults",
      "Offline outgrower collection & batch traceability module",
    ],
    idealFor: [
      "Commercial irrigated farms, greenhouses, and orchards",
      "Agri-aggregators and outgrower schemes managing smallholder farmers",
      "Poultry, dairy, and cold-chain storage operators",
    ],
    whatsappInquiry:
      "Hello Integrated Core Limited, I would like to discuss an AgriTech telemetry or solar automation project (CORE-FIELD).",
  },

  "mining-ops": {
    slug: "mining-ops",
    code: "CORE-MINE",
    title: "Mining & Industrial Contractor Operations IT",
    shortTitle: "Mining & Industrial IT",
    tagline:
      "Offline-first contractor safety verification, heavy equipment inspection logs, and local-content vendor compliance portals.",
    overview:
      "Mining sites and industrial contractors operate under strict safety, asset-uptime, and Zambian local-content compliance mandates. Integrated Core builds rugged NFC/RFID field verification apps and centralized compliance portals that function reliably underground or at remote pit gates.",
    zambianChallenge:
      "Slow paper-based safety inductions, unverified contractor certifications at site gates, and fragmented Excel tracking for equipment maintenance and local-content reporting.",
    iclApproach:
      "NFC/RFID-enabled worker badges verified instantly on offline rugged handhelds, paired with structured cloud portals for procurement and ESG audit trails.",
    architectureSpecs: [
      {
        layer: "SITE ACCESS & HSE",
        title: "NFC/RFID Induction & PPE Verification",
        details:
          "Gate supervisors scan worker badges offline to confirm valid medicals, safety inductions, and zone clearance before shift entry.",
      },
      {
        layer: "ASSET TELEMETRY",
        title: "NFC Equipment Pre-Start & Diesel Logs",
        details:
          "Operators tap an NFC tag mounted on machinery to complete mandatory pre-shift safety checklists and log fuel/hour-meter readings.",
      },
      {
        layer: "COMPLIANCE PORTAL",
        title: "Vendor & Local-Content Reporting",
        details:
          "Centralized supplier onboarding, PACRA/ZRA/NAPSA document expiry alerts, and exportable audit logs for mine procurement teams.",
      },
    ],
    deliverables: [
      "Offline-first Android inspection & gate check-in application",
      "Rugged industrial NFC/RFID tags and contractor ID cards",
      "Central HSE, fleet maintenance, and vendor compliance web portal",
      "Custom API/ERP integration and on-site engineering support",
    ],
    idealFor: [
      "Mining contractors, engineering subcontractors, and haulage fleets",
      "Industrial plants, quarries, and energy infrastructure sites",
      "Procurement teams tracking Zambian local-content compliance",
    ],
    whatsappInquiry:
      "Hello Integrated Core Limited, we would like to scope a Mining/Industrial IT or NFC compliance system (CORE-MINE).",
  },
};

export const solutionSlugs = Object.keys(solutionsData);