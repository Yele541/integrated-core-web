import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sand/25 bg-obsidian-surface px-6 py-14 text-center sm:px-12 lg:py-16">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sand">
            Ready to Deploy
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Let&apos;s architect your next security, NFC, or field software
            system.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted">
            Whether you need 20 custom NFC cards for your Lusaka sales team or an
            offline-resilient site access and telemetry platform, our engineers
            scope and deliver end-to-end.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-sand px-6 py-3.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90"
            >
              Request Technical Proposal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hello Integrated Core Limited, we would like to schedule a scoping call."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-sage/50 bg-sage/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sage/25"
            >
              <MessageCircle className="h-4 w-4 text-sage-light" />
              Message Engineers on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}