import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  MessageCircle,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { solutionsData, solutionSlugs } from "@/config/solutions";

interface SolutionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionsData[slug];

  if (!solution) {
    return { title: "Solution Not Found" };
  }

  return {
    title: solution.title,
    description: solution.tagline,
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = solutionsData[slug];

  if (!solution) {
    notFound();
  }

  const otherVerticals = siteConfig.verticals.filter((v) => v.slug !== slug);

  return (
    <div className="bg-obsidian">
      {/* Top Breadcrumb & Hero */}
      <section className="border-b border-obsidian-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-sand"
          >
            <ArrowLeft className="h-4 w-4" />
            All Engineering Verticals
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-obsidian-border bg-obsidian-surface px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-sage-light" />
                <span className="font-mono text-xs font-semibold tracking-wider text-sand">
                  {solution.code} · {siteConfig.shortName} DIVISION
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                {solution.title}
              </h1>

              <p className="max-w-3xl text-lg leading-relaxed text-ink-muted">
                {solution.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              <Link
                href={`/contact?vertical=${solution.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sand px-5 py-3.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90"
              >
                Request Technical Scoping
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(solution.whatsappInquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sage/50 bg-sage/15 px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sage/25"
              >
                <MessageCircle className="h-4 w-4 text-sage-light" />
                Discuss on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + Challenge vs Engineering Response */}
      <section className="border-b border-obsidian-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {solution.overview}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-7">
              <div className="flex items-center gap-2.5 text-sand-muted">
                <ShieldAlert className="h-5 w-5 text-sand" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  The Operational Bottleneck
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink">
                {solution.zambianChallenge}
              </p>
            </div>

            <div className="rounded-2xl border border-sage/40 bg-obsidian-surface p-7">
              <div className="flex items-center gap-2.5 text-sage-light">
                <Cpu className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Integrated Core Architecture
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink">
                {solution.iclApproach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Layer Technical Stack */}
      <section className="border-b border-obsidian-border bg-obsidian-surface/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-sand" />
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              System Architecture &amp; Hardware Stack
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {solution.architectureSpecs.map((spec) => (
              <div
                key={spec.layer}
                className="rounded-2xl border border-obsidian-border bg-obsidian p-6"
              >
                <span className="font-mono text-xs font-semibold tracking-wider text-sage-light">
                  {spec.layer}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-sand">
                  {spec.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {spec.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Ideal Deployments */}
      <section className="border-b border-obsidian-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Deliverables */}
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-7">
              <div className="flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-sand" />
                <h3 className="text-xl font-semibold text-ink">
                  What We Deliver &amp; Deploy
                </h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {solution.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-ink-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal Deployments */}
            <div className="rounded-2xl border border-obsidian-border bg-obsidian-surface p-7">
              <h3 className="text-xl font-semibold text-ink">
                Ideal Deployment Environments
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Designed for organizations across Zambia requiring dependable
                field execution:
              </p>
              <ul className="mt-6 space-y-3.5">
                {solution.idealFor.map((env) => (
                  <li
                    key={env}
                    className="flex items-start gap-3 text-sm text-ink"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sand" />
                    <span>{env}</span>
                  </li>
                ))}
              </ul>

              {solution.slug === "sme-nfc-cards" && (
                <div className="mt-7 border-t border-obsidian-border pt-5">
                  <Link
                    href="/nfc-packages"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sand hover:text-ink"
                  >
                    Compare SME NFC Card Packages &amp; ZMW Pricing
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Navigation to Other Verticals */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sand-muted">
            Explore Other ICL Divisions
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {otherVerticals.map((v) => (
              <Link
                key={v.slug}
                href={`/solutions/${v.slug}`}
                className="group rounded-xl border border-obsidian-border bg-obsidian-surface p-5 transition-colors hover:border-sand/40"
              >
                <span className="font-mono text-xs text-sage-light">
                  {v.code}
                </span>
                <p className="mt-2 text-base font-semibold text-ink group-hover:text-sand">
                  {v.shortTitle}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs text-ink-muted">
                  {v.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}