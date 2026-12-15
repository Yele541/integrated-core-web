"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, ArrowUpRight, Sparkles } from "lucide-react";
import { nfcPackages, packageComparisonRows } from "@/config/packages";
import { getWhatsAppUrl } from "@/config/site";

type Currency = "ZMW" | "USD";

export function NfcPackagesClient() {
  const [currency, setCurrency] = useState<Currency>("ZMW");

  return (
    <div className="space-y-16">
      {/* Currency Switcher */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-obsidian-border pb-6 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-muted">
          All hardware ships pre-encoded and linked to your ICL cloud profile.
        </p>
        <div className="inline-flex rounded-lg border border-obsidian-border bg-obsidian-surface p-1">
          <button
            type="button"
            onClick={() => setCurrency("ZMW")}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
              currency === "ZMW"
                ? "bg-sand text-obsidian"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            ZMW (K)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
              currency === "USD"
                ? "bg-sand text-obsidian"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-7 lg:grid-cols-3">
        {nfcPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
              pkg.featured
                ? "border-sand bg-obsidian-surface shadow-xl shadow-black/40"
                : "border-obsidian-border bg-obsidian-surface/60"
            }`}
          >
            {pkg.badge && (
              <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-sage/20 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-sage-light">
                <Sparkles className="h-3.5 w-3.5" />
                {pkg.badge}
              </div>
            )}

            <div>
              <h2 className="text-xl font-bold text-ink">{pkg.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{pkg.tagline}</p>

              <div className="mt-6 border-y border-obsidian-border py-5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-bold text-sand">
                    {currency === "ZMW"
                      ? `K${pkg.priceZmw.toLocaleString()}`
                      : `$${pkg.priceUsd}`}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {currency}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ink-muted">
                  {pkg.billingNote}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {pkg.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-ink-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 pt-4">
              <a
                href={getWhatsAppUrl(pkg.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90 ${
                  pkg.featured
                    ? "bg-sand text-obsidian"
                    : "bg-sage text-ink hover:bg-sage-light"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                Order via WhatsApp
              </a>
              <Link
                href={`/contact?vertical=sme-nfc-cards&package=${pkg.id}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-xs font-medium text-ink-muted transition-colors hover:border-sand/40 hover:text-ink"
              >
                Request Formal Invoice / Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Technical Comparison Table */}
      <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-6 sm:p-8">
        <h3 className="text-lg font-bold text-ink">
          Hardware &amp; Platform Specification Matrix
        </h3>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-150 text-left text-sm">
            <thead>
              <tr className="border-b border-obsidian-border font-mono text-xs uppercase text-sand">
                <th className="pb-3.5 pr-4">Capability</th>
                <th className="pb-3.5 px-4">Executive Solo</th>
                <th className="pb-3.5 px-4">SME Growth Kit</th>
                <th className="pb-3.5 pl-4">Corporate (10+)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-border text-ink-muted">
              {packageComparisonRows.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3.5 pr-4 font-medium text-ink">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4">{row.solo}</td>
                  <td className="py-3.5 px-4 text-sand-muted">{row.sme}</td>
                  <td className="py-3.5 pl-4">{row.corporate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}