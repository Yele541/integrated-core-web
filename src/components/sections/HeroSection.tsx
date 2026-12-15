import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  WifiOff,
  Cpu,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-obsidian-border">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-225 -translate-x-1/2 rounded-full bg-sage/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Positioning */}
          <div className="space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-surface px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-sage-light" />
              <span className="font-mono text-xs tracking-wider text-sand">
                LUSAKA · CONNECTED OPERATIONS &amp; FIELD TECH
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Engineering resilient{" "}
              <span className="text-sand">software &amp; NFC hardware</span> for
              real-world operations.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
              {siteConfig.name} builds anti-cloning NFC access security, smart
              SME tap cards, solar farm telemetry, and offline-first mining
              compliance systems engineered to perform reliably across Zambia.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sand px-6 py-3.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90"
              >
                Scope Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/nfc-packages"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-obsidian-border bg-obsidian-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-sand/50 hover:text-sand"
              >
                Explore SME NFC Cards
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-sage-light transition-colors hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" />
                Direct WhatsApp
              </a>
            </div>

            {/* Engineering Trust Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-obsidian-border pt-6 sm:max-w-lg">
              <div>
                <p className="font-mono text-xs text-sand-muted">RESILIENCE</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  Offline-First Sync
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-sand-muted">SECURITY</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  DESFire EV3 Crypto
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-sand-muted">DEPLOYMENT</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  Hardware + Cloud
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Live Architecture Stack Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-obsidian-border pb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-sand" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-ink">
                    ICL CORE ARCHITECTURE
                  </span>
                </div>
                <span className="rounded bg-sage/20 px-2 py-0.5 font-mono text-[11px] text-sage-light">
                  OPERATIONAL
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {[
                  {
                    code: "CORE-ACCESS",
                    name: "NFC Door & Shift Controller",
                    detail: "UPS-backed edge node · Local SQLite queue",
                    status: "Encrypted",
                  },
                  {
                    code: "CORE-TAP",
                    name: "SME Dynamic NFC Router",
                    detail: "icore.zm/c/{id} · Instant profile & MoMo links",
                    status: "Sub-50ms",
                  },
                  {
                    code: "CORE-FIELD",
                    name: "AgriTech LoRa & GSM Node",
                    detail: "Solar pump relay + soil moisture telemetry",
                    status: "Low-Power",
                  },
                  {
                    code: "CORE-MINE",
                    name: "Contractor Safety & Asset Log",
                    detail: "Offline mobile check-in + ESG audit trail",
                    status: "Synced",
                  },
                ].map((node) => (
                  <div
                    key={node.code}
                    className="rounded-xl border border-obsidian-border bg-obsidian/80 p-4 transition-colors hover:border-sand/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-sand">
                        {node.code}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sage-light">
                        <CheckCircle2 className="h-3 w-3" />
                        {node.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {node.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-obsidian-border pt-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="h-3.5 w-3.5 text-sand" />
                  Zero-downtime local cache
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-sage-light" />
                  End-to-end TLS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}