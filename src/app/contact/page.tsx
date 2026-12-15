import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Request Technical Scoping & Quote",
  description:
    "Contact Integrated Core Limited in Lusaka to scope NFC access security, SME smart cards, AgriTech telemetry, or custom enterprise software.",
};

export default function ContactPage() {
  return (
    <div className="bg-obsidian py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Engineering Contacts */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
                DIRECT ENGINEERING DESK
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Scope your deployment with our partners.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Share your operational requirements or NFC hardware quantities.
                We respond within one business day with a clear architecture
                recommendation and quote.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-obsidian-border bg-obsidian-surface p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sand" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Operations Base
                  </p>
                  <p className="text-sm text-ink-muted">
                    {siteConfig.location} (Serving Lusaka, Copperbelt &amp;
                    Nationwide)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sand" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Proposals &amp; Tenders
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-ink-muted hover:text-sand"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sand" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Turnaround SLA
                  </p>
                  <p className="text-sm text-ink-muted">
                    Mon – Sat · Same-day WhatsApp response &amp; 24h formal
                    quotes
                  </p>
                </div>
              </div>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-sage/50 bg-sage/15 p-5 transition-colors hover:bg-sage/25"
            >
              <div className="flex items-center gap-3.5">
                <MessageCircle className="h-6 w-6 text-sage-light" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Prefer WhatsApp?
                  </p>
                  <p className="text-xs text-ink-muted">
                    Tap to message our technical desk directly
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-sand">
                CHAT →
              </span>
            </a>
          </div>

          {/* Right Column: Interactive Scoping Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-2xl border border-obsidian-border bg-obsidian-surface" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}