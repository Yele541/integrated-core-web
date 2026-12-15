import Link from "next/link";
import { Cpu, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-obsidian-border bg-obsidian-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand/30 bg-obsidian text-sand">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-ink">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-mono text-xs text-sand">
              {siteConfig.domain}
            </p>
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sand">
              Engineering Verticals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {siteConfig.verticals.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/solutions/${v.slug}`}
                    className="transition-colors hover:text-sand"
                  >
                    {v.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sand">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-sand"
                >
                  Leadership &amp; Founders
                </Link>
              </li>
              <li>
                <Link
                  href="/nfc-packages"
                  className="transition-colors hover:text-sand"
                >
                  SME NFC Card Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-sand"
                >
                  Request Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Ndola Direct Channels Column (Both WhatsApp Numbers) */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sand">
              Ndola Operations Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-sand"
                >
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.whatsappPartners.map((partner) => (
                <li key={partner.phoneNumber} className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${partner.name}, I would like to inquire with Integrated Core Limited.`,
                      partner.phoneNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sand"
                  >
                    <span className="block text-xs text-ink">
                      {partner.name}
                    </span>
                    <span className="font-mono text-xs text-sand">
                      {partner.phoneDisplay}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar (Static Year fixes Next.js 16 Prerender Error) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-obsidian-border pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono">
            Engineered in Ndola, Copperbelt · Built for Field Resilience
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;