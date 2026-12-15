import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cpu, ShieldCheck, Truck } from "lucide-react";
import { NfcPricingGrid } from "@/components/sections/NfcPricingGrid";
import { hardwareSpecs } from "@/config/packages";

export const metadata: Metadata = {
  title: "SME NFC Card Packages & Pricing",
  description:
    "Order custom NFC business cards, acrylic counter stands, and dual-chip DESFire security badges in Lusaka, Zambia.",
};

export default function NfcPackagesPage() {
  return (
    <div className="bg-obsidian">
      {/* Header */}
      <section className="border-b border-obsidian-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
              CORE-TAP · HARDWARE &amp; CLOUD PACKAGES
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Smart NFC Cards &amp; Counter Stands for Modern Businesses.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Stop reprinting paper cards. Every Integrated Core NFC product
              connects to an editable cloud profile with tap analytics, WhatsApp
              shortcuts, and Mobile Money payment links.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Section */}
      <section className="border-b border-obsidian-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NfcPricingGrid />
        </div>
      </section>

      {/* Hardware Specifications Table */}
      <section className="border-b border-obsidian-border bg-obsidian-surface/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-sand" />
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Hardware &amp; Chip Specifications
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-obsidian-border bg-obsidian">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-obsidian-border bg-obsidian-surface font-mono text-xs uppercase text-sand">
                <tr>
                  <th className="px-6 py-4">Material / Form Factor</th>
                  <th className="px-6 py-4">NFC Silicon</th>
                  <th className="px-6 py-4">Build &amp; Durability</th>
                  <th className="px-6 py-4">Recommended Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian-border text-ink-muted">
                {hardwareSpecs.map((spec) => (
                  <tr key={spec.finish} className="hover:bg-obsidian-surface/50">
                    <td className="px-6 py-4 font-semibold text-ink">
                      {spec.finish}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-sage-light">
                      {spec.chip}
                    </td>
                    <td className="px-6 py-4">{spec.durability}</td>
                    <td className="px-6 py-4">{spec.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Delivery & Custom Engineering Banner */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-7">
              <Truck className="h-6 w-6 text-sand" />
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Lusaka Encoding &amp; Nationwide Courier
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Standard PVC cards and counter stands are encoded and dispatched
                within 24–48 hours in Lusaka, with overnight courier delivery to
                Ndola, Kitwe, Livingstone, and Solwezi.
              </p>
            </div>

            <div className="rounded-2xl border border-sage/40 bg-obsidian-surface p-7">
              <ShieldCheck className="h-6 w-6 text-sage-light" />
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Need Custom API or Door Access Integration?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We encode bulk batches with custom NDEF payloads, CRM webhooks,
                or encrypted DESFire keys for office and mining site entry.
              </p>
              <Link
                href="/contact?vertical=nfc-security"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sand hover:text-ink"
              >
                Talk to an NFC Systems Engineer
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}