"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, ArrowUpRight } from "lucide-react";
import { nfcPackages } from "@/config/packages";
import { getWhatsAppUrl } from "@/config/site";

export function NfcPricingGrid() {
  const [currency, setCurrency] = useState<"ZMW" | "USD">("ZMW");

  return (
    <div>
      {/* Currency Switcher */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-muted">
          All packages include custom graphic layout, chip encoding, and cloud
          profile setup.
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
            ZMW (Kwacha)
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
      <div className="mt-8 grid gap-7 lg:grid-cols-3">
        {nfcPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
              pkg.featured
                ? "border-sand bg-obsidian-surface shadow-2xl"
                : "border-obsidian-border bg-obsidian-surface/70"
            }`}
          >
            {pkg.badge && (
              <span className="absolute -top-3 right-6 rounded-full bg-sage px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-ink">
                {pkg.badge}
              </span>
            )}

            <div>
              <h2 className="text-xl font-bold text-ink">{pkg.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{pkg.tagline}</p>

              <div className="mt-6 border-y border-obsidian-border py-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-sand sm:text-4xl">
                    {currency === "ZMW"
                      ? `K${pkg.priceZmw.toLocaleString()}`
                      : `$${pkg.priceUsd}`}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {currency}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-sand-muted">
                  {pkg.billingNote}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {pkg.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-ink-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5 pt-4">
              <a
                href={getWhatsAppUrl(pkg.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90 ${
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
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-xs font-medium text-ink-muted transition-colors hover:border-sand/40 hover:text-sand"
              >
                Request Invoice / Custom Branding
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}