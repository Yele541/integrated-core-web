import type { IssuerLogoKey } from "@/components/ui/IssuerLogo";

export interface EducationItem {
  institution: string;
  program: string;
  level: string;
  logoKey: IssuerLogoKey;
  logoSrc?: string; // Optional: e.g. "/logos/northrise.png"
  status?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  logoKey: IssuerLogoKey;
  logoSrc?: string;
  issuedDate?: string;
  credentialId?: string;
  credentialUrl?: string; // Paste Skillshop / Canva verification link here
}

export interface FounderProfile {
  name: string;
  initials: string;
  role: string;
  bio: string;
  whatsappIndex: number;
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const foundersData: FounderProfile[] = [
  {
    name: "Yeletsani Tembo",
    initials: "YT",
    role: "Co-Founder & Director · Systems & Software Engineering",
    bio: "Leads systems architecture, embedded NFC/RFID hardware engineering, and offline-first software development for enterprise, agricultural, and industrial deployments.",
    whatsappIndex: 0,
    education: [
      {
        institution: "Northrise University",
        program: "Bachelor of Information Technology (BIT) — Web & Software Development",
        level: "Tertiary Education",
        logoKey: "northrise",
        status: "In Progress",
      },
      {
        institution: "David Kaunda National STEM Secondary School",
        program: "STEM Secondary Education",
        level: "Secondary Education",
        logoKey: "dk-stem",
        status: "Completed",
      },
    ],
    certifications: [
      {
        title: "C, C++ Data Structures and Algorithms",
        issuer: "Computer Science & Systems Programming",
        logoKey: "cpp",
      },
    ],
  },
  {
    name: "Taonga Chisanyi",
    initials: "TC",
    role: "Co-Founder & Director · Operations, HR & Brand Strategy",
    bio: "Leads organizational operations, human resource governance, brand design, and digital client acquisition across the Copperbelt and nationwide.",
    whatsappIndex: 1,
    education: [
      {
        institution: "Northrise University",
        program: "Bachelor of Human Resource Management (BHRM)",
        level: "Tertiary Education",
        logoKey: "northrise",
        status: "In Progress",
      },
      {
        institution: "David Kaunda National STEM Secondary School",
        program: "STEM Secondary Education",
        level: "Secondary Education",
        logoKey: "dk-stem",
        status: "Completed",
      },
    ],
    certifications: [
      {
        title: "Fundamentals of Digital Marketing",
        issuer: "Google Digital Academy (Skillshop)",
        logoKey: "google",
        issuedDate: "Issued Dec 2025",
        credentialId: "391996682",
      },
      {
        title: "Graphic Design Essentials",
        issuer: "Canva",
        logoKey: "canva",
        issuedDate: "Issued Dec 2025",
        credentialId: "2a3c75",
      },
    ],
  },
];