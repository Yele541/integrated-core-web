import Link from "next/link";
import {
  Shield,
  CreditCard,
  Sprout,
  HardHat,
  ArrowRight,
  Check,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const verticalIcons: Record<string, React.ReactNode> = {
  "nfc-security": <Shield className="h-5 w-5 text-sand" />,
  "sme-nfc-cards": <CreditCard className="h-5 w-5 text-sand" />,
  agritech: <Sprout className="h-5 w-5 text-sand" />,
  "mining-ops": <HardHat className="h-5 w-5 text-sand" />,
};

export function VerticalsSection() {
  return (
    <section
      id="solutions"
      className="border-b border-obsidian-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
            Core Engineering Divisions
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Four specialized verticals. One unified engineering backbone.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            We bridge physical field hardware—NFC readers, smart cards, and IoT
            sensors—with custom web, mobile, and financial software tailored to
            Zambian industry.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.verticals.map((vertical) => (
            <div
              key={vertical.slug}
              className="group flex flex-col justify-between rounded-2xl border border-obsidian-border bg-obsidian-surface p-7 transition-colors hover:border-sand/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-obsidian-border bg-obsidian">
                    {verticalIcons[vertical.slug]}
                  </div>
                  <span className="rounded-md border border-obsidian-border bg-obsidian px-2.5 py-1 font-mono text-xs text-sand-muted">
                    {vertical.code}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-ink group-hover:text-sand">
                  {vertical.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {vertical.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-obsidian-border pt-5">
                  {vertical.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <Link
                  href={`/solutions/${vertical.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sand transition-colors hover:text-ink"
                >
                  Explore {vertical.shortTitle}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}