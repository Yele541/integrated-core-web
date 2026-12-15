"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wifi,
  Smartphone,
  ArrowUpRight,
  UserCheck,
  Store,
  ShieldAlert,
} from "lucide-react";

type CardMode = "executive" | "sme" | "security";

const cardModes: Record<
  CardMode,
  {
    label: string;
    cardTitle: string;
    cardSubtitle: string;
    chipType: string;
    phoneHeader: string;
    phoneAction: string;
    phoneMeta: string[];
  }
> = {
  executive: {
    label: "Executive Business Card",
    cardTitle: "MWILA TEMBO",
    cardSubtitle: "Managing Partner · Integrated Core Limited",
    chipType: "NTAG215 · Matte Obsidian PVC",
    phoneHeader: "Digital vCard & Instant Connect",
    phoneAction: "Save Contact + WhatsApp Direct",
    phoneMeta: [
      "1-tap save to iPhone & Android contacts",
      "Company profile, LinkedIn & location pin",
      "Edit phone/title anytime from ICL Cloud",
    ],
  },
  sme: {
    label: "SME Retail & Cafe Stand",
    cardTitle: "LUSAKA ROASTERS",
    cardSubtitle: "Tap to View Menu · Pay via MoMo · Earn Points",
    chipType: "NTAG213 · Acrylic Counter Stand",
    phoneHeader: "Customer Growth Hub",
    phoneAction: "Open Menu & Loyalty Stamp (4/5)",
    phoneMeta: [
      "Instant digital menu or product catalog",
      "Direct Airtel / MTN Mobile Money payment link",
      "1-tap Google Business review prompt",
    ],
  },
  security: {
    label: "Staff & Site Access Badge",
    cardTitle: "ID #ICL-0482",
    cardSubtitle: "Authorized Contractor · Zone B & Server Room",
    chipType: "MIFARE DESFire EV3 · Encrypted",
    phoneHeader: "Gate Reader & Attendance Sync",
    phoneAction: "Access Granted · Shift Clocked 07:58",
    phoneMeta: [
      "AES-128 encrypted anti-cloning handshake",
      "Instant door relay trigger + payroll timestamp",
      "Works offline during power or internet cuts",
    ],
  },
};

export function NfcShowcaseSection() {
  const [mode, setMode] = useState<CardMode>("executive");
  const active = cardModes[mode];

  return (
    <section className="border-b border-obsidian-border py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Controls & Explanation */}
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
              Interactive Hardware Preview
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              One tap bridges physical credentials with cloud software.
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              Switch between our three most requested NFC deployments below to
              preview what happens the instant a card or badge is tapped.
            </p>

            {/* Mode Switcher */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setMode("executive")}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  mode === "executive"
                    ? "border-sand bg-sand text-obsidian"
                    : "border-obsidian-border bg-obsidian-surface text-ink-muted hover:text-ink"
                }`}
              >
                <UserCheck className="h-4 w-4" />
                Executive Card
              </button>
              <button
                type="button"
                onClick={() => setMode("sme")}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  mode === "sme"
                    ? "border-sand bg-sand text-obsidian"
                    : "border-obsidian-border bg-obsidian-surface text-ink-muted hover:text-ink"
                }`}
              >
                <Store className="h-4 w-4" />
                SME Shop Stand
              </button>
              <button
                type="button"
                onClick={() => setMode("security")}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  mode === "security"
                    ? "border-sand bg-sand text-obsidian"
                    : "border-obsidian-border bg-obsidian-surface text-ink-muted hover:text-ink"
                }`}
              >
                <ShieldAlert className="h-4 w-4" />
                Security Badge
              </button>
            </div>

            <ul className="space-y-2.5 pt-2">
              {active.phoneMeta.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm text-ink-muted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-light" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                href="/nfc-packages"
                className="inline-flex items-center gap-2 rounded-lg bg-sage px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sage-light"
              >
                View SME NFC Card Packages &amp; Pricing
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: Visual Card + Reader Response */}
          <div className="space-y-5 lg:col-span-6">
            {/* Physical NFC Card Mockup */}
            <div className="relative mx-auto max-w-md rounded-2xl border border-sand/30 bg-linear-to-br from-[#1E2026] via-obsidian to-[#16181D] p-7 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-sand">
                  INTEGRATED CORE
                </span>
                <Wifi className="h-5 w-5 rotate-90 text-sand-muted" />
              </div>

              <div className="mt-10">
                <p className="text-lg font-bold tracking-wide text-ink">
                  {active.cardTitle}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {active.cardSubtitle}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-obsidian-border/80 pt-3">
                <span className="font-mono text-[11px] text-sage-light">
                  {active.chipType}
                </span>
                <span className="font-mono text-[11px] text-sand-muted">
                  TAP READY
                </span>
              </div>
            </div>

            {/* Simulated Tap Output */}
            <div className="mx-auto max-w-md rounded-xl border border-sage/40 bg-obsidian-surface p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="h-4 w-4 text-sage-light" />
                  <span className="text-xs font-semibold text-ink">
                    {active.phoneHeader}
                  </span>
                </div>
                <span className="rounded bg-sage/20 px-2 py-0.5 font-mono text-[10px] text-sage-light">
                  NFC TRIGGERED
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-sand">
                → {active.phoneAction}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}