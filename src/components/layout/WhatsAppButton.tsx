"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-76 rounded-2xl border border-obsidian-border bg-obsidian-surface p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-obsidian-border pb-2.5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sand">
                ICL WhatsApp Desk
              </p>
              <p className="text-xs text-ink-muted">
                Choose a director to chat with:
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="rounded-md p-1 text-ink-muted hover:bg-obsidian hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {siteConfig.whatsappPartners.map((partner) => (
              <a
                key={partner.phoneNumber}
                href={getWhatsAppUrl(
                  `Hello ${partner.name}, I would like to connect regarding Integrated Core Limited.`,
                  partner.phoneNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-obsidian-border bg-obsidian p-3 transition-colors hover:border-sand/50"
              >
                <div>
                  <p className="text-xs font-semibold text-ink">
                    {partner.name}
                  </p>
                  <p className="text-[11px] text-ink-muted">{partner.role}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-sage-light">
                    {partner.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sand" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-3 text-xs font-semibold text-ink shadow-xl transition-transform hover:scale-105 hover:bg-sage-light"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp Desk</span>
      </button>
    </div>
  );
}

export default WhatsAppFloat;