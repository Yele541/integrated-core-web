"use client";

import { useState, } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialVertical = searchParams.get("vertical") || "nfc-security";
  const initialPackage = searchParams.get("package");

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vertical, setVertical] = useState(initialVertical);
  const [budgetRange, setBudgetRange] = useState("ZMW 2,500 – 15,000");
  const [details, setDetails] = useState(
    initialPackage ? `Interested in NFC package: ${initialPackage}. ` : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

 

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          company,
          email,
          phone,
          vertical,
          budgetRange,
          details,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setErrorMsg("Network error. You can also send your inquiry directly via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappSummaryUrl = getWhatsAppUrl(
    `Hello Integrated Core Limited, my name is ${fullName || "a prospective client"}${
      company ? ` (${company})` : ""
    }. I'd like to scope a ${vertical} project. ${details}`
  );

  if (referenceId) {
    return (
      <div className="rounded-2xl border border-sage/50 bg-obsidian-surface p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage-light">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-ink">
          Technical Brief Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Thank you, <span className="font-semibold text-ink">{fullName}</span>.
          Your inquiry reference is{" "}
          <span className="font-mono text-sand">{referenceId}</span>. One of
          our Lusaka engineering partners will review your scope and respond
          shortly.
        </p>

        <div className="mt-6 border-t border-obsidian-border pt-6">
          <p className="text-xs text-ink-muted">
            Need an immediate response on site or urgent NFC dispatch?
          </p>
          <a
            href={whatsappSummaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-sage px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sage-light"
          >
            <MessageCircle className="h-4 w-4" />
            Forward Brief to WhatsApp Desk
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-obsidian-border bg-obsidian-surface p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Chanda Banda"
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-sand focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Company / Farm / Site
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Kafue Agro Estates"
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-sand focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+260 97..."
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-sand focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Work Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.co.zm"
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-sand focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Solution Division
          </label>
          <select
            value={vertical}
            onChange={(e) => setVertical(e.target.value)}
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink focus:border-sand focus:outline-none"
          >
            {siteConfig.verticals.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.code} — {v.shortTitle}
              </option>
            ))}
            <option value="custom-software">Custom Web / Mobile / Finance Software</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
            Estimated Budget Range
          </label>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-2.5 text-sm text-ink focus:border-sand focus:outline-none"
          >
            <option value="Under ZMW 2,500">Under ZMW 2,500 (SME NFC Cards)</option>
            <option value="ZMW 2,500 – 15,000">ZMW 2,500 – 15,000</option>
            <option value="ZMW 15,000 – 50,000">ZMW 15,000 – 50,000</option>
            <option value="ZMW 50,000+ (Enterprise)">ZMW 50,000+ (Enterprise / Site Deployment)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs uppercase tracking-wider text-sand-muted">
          Project Requirements &amp; Site Location *
        </label>
        <textarea
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us about your number of doors/staff, NFC card quantity, farm telemetry needs, or software workflow..."
          className="mt-2 w-full rounded-lg border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:border-sand focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-sand px-6 py-3.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Scope...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Scoping Request
            </>
          )}
        </button>

        <a
          href={whatsappSummaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-sage/50 bg-sage/15 px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sage/25"
        >
          <MessageCircle className="h-4 w-4 text-sage-light" />
          Send via WhatsApp Instead
        </a>
      </div>
    </form>
  );
}