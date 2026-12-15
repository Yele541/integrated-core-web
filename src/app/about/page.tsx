import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { IssuerLogo } from "@/components/ui/IssuerLogo";
import { foundersData } from "@/config/leadership";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Leadership & Company Profile",
  description:
    "Meet Yeletsani Tembo and Taonga Chisanyi, co-founders of Integrated Core Limited in Ndola, Zambia.",
};

export default function AboutPage() {
  return (
    <div className="bg-obsidian">
      {/* Header */}
      <section className="border-b border-obsidian-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
              ABOUT INTEGRATED CORE LIMITED
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Engineered in Ndola for Real-World Zambian Operations.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Integrated Core Limited (ICL) designs and deploys resilient NFC
              access hardware, smart SME tap cards, solar farm telemetry, and
              offline-capable industrial systems built for continuous uptime.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership & LinkedIn-Style Credentials */}
      <section className="border-b border-obsidian-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sand">
              OWNERSHIP &amp; GOVERNANCE
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Company Directors &amp; Leadership
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Direct accountability from systems architecture through on-site
              commissioning.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {foundersData.map((founder) => {
              const partnerContact =
                siteConfig.whatsappPartners[founder.whatsappIndex];

              return (
                <article
                  key={founder.name}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-surface shadow-xl"
                >
                  <div>
                    {/* Profile Banner & Header */}
                    <div className="h-20 border-b border-obsidian-border bg-linear-to-r from-sage/30 via-obsidian-surface to-sand/20" />
                    <div className="px-6 pb-6 sm:px-8">
                      <div className="-mt-9 flex flex-wrap items-end justify-between gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-obsidian-surface bg-obsidian font-mono text-xl font-bold text-sand shadow-lg">
                          {founder.initials}
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian px-3 py-1 font-mono text-[11px] text-sand">
                          <ShieldCheck className="h-3.5 w-3.5 text-sage-light" />
                          ICL Co-Founder
                        </span>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-2xl font-bold text-ink">
                          {founder.name}
                        </h3>
                        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-sage-light">
                          {founder.role}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          {founder.bio}
                        </p>
                      </div>

                      {/* Education Section */}
                      <div className="mt-7 border-t border-obsidian-border pt-6">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-sand" />
                          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sand">
                            Education
                          </h4>
                        </div>

                        <div className="mt-4 space-y-4">
                          {founder.education.map((edu) => (
                            <div
                              key={`${edu.institution}-${edu.program}`}
                              className="flex items-start gap-3.5 rounded-xl border border-obsidian-border/80 bg-obsidian/70 p-3.5"
                            >
                              <IssuerLogo
                                logoKey={edu.logoKey}
                                logoSrc={edu.logoSrc}
                                alt={edu.institution}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="text-sm font-semibold text-ink">
                                    {edu.institution}
                                  </p>
                                  {edu.status && (
                                    <span className="rounded-full bg-obsidian-surface px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                                      {edu.status}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                                  {edu.program}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Licenses & Certifications Section */}
                      <div className="mt-7 border-t border-obsidian-border pt-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-sage-light" />
                            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sand">
                              Licenses &amp; Certifications
                            </h4>
                          </div>
                          <span className="rounded-full border border-obsidian-border bg-obsidian px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                            {founder.certifications.length}
                          </span>
                        </div>

                        <div className="mt-4 divide-y divide-obsidian-border rounded-xl border border-obsidian-border/80 bg-obsidian/70">
                          {founder.certifications.map((cert) => (
                            <div
                              key={cert.title}
                              className="flex items-start gap-3.5 p-4"
                            >
                              <IssuerLogo
                                logoKey={cert.logoKey}
                                logoSrc={cert.logoSrc}
                                alt={cert.issuer}
                              />

                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-ink">
                                  {cert.title}
                                </p>
                                <p className="mt-0.5 text-xs text-ink-muted">
                                  {cert.issuer}
                                </p>

                                {(cert.issuedDate || cert.credentialId) && (
                                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted/80">
                                    {cert.issuedDate && (
                                      <span>{cert.issuedDate}</span>
                                    )}
                                    {cert.credentialId && (
                                      <span>
                                        Credential ID {cert.credentialId}
                                      </span>
                                    )}
                                  </div>
                                )}

                                {cert.credentialId && (
                                  <div className="mt-3">
                                    {cert.credentialUrl ? (
                                      <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-surface px-3.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-sand hover:text-sand"
                                      >
                                        Show credential
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                    ) : (
                                      <span className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-surface px-3.5 py-1 text-xs font-medium text-ink">
                                        Show credential
                                        <ExternalLink className="h-3 w-3 text-sand" />
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Direct Partner WhatsApp Footer */}
                  {partnerContact && (
                    <div className="border-t border-obsidian-border bg-obsidian/50 px-6 py-4 sm:px-8">
                      <a
                        href={getWhatsAppUrl(
                          `Hello ${founder.name}, I would like to connect regarding Integrated Core Limited.`,
                          partnerContact.phoneNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-obsidian-border bg-obsidian-surface px-4 py-2.5 text-xs font-semibold text-sand transition-colors hover:border-sand/50 hover:text-ink sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4 text-sage-light" />
                        WhatsApp {founder.name.split(" ")[0]} (
                        {partnerContact.phoneDisplay})
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ndola Operations Banner */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-7">
              <MapPin className="h-6 w-6 text-sand" />
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Headquartered in Ndola, Copperbelt
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Strategically positioned in Ndola to serve Copperbelt mining
                contractors, commercial farms, and SMEs, with rapid dispatch
                and field deployment to Kitwe, Solwezi, Lusaka, and nationwide.
              </p>
            </div>

            <div className="rounded-2xl border border-sage/40 bg-obsidian-surface p-7">
              <Building2 className="h-6 w-6 text-sage-light" />
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Ready to Scope a Project?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Request a site assessment, hardware batch quote, or custom
                software architecture proposal directly from our engineering desk.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sand hover:text-ink"
              >
                Open Consultation Form
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}