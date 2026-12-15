"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Cpu, Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

const companyLinks = [
  {
    label: "Leadership & Founders",
    description: "Directors, education & certifications",
    href: "/about",
  },
  {
    label: "SME NFC Card Packages",
    description: "Smart business cards & counter stands",
    href: "/nfc-packages",
  },
  {
    label: "Request Consultation",
    description: "Project scoping & hardware quotes",
    href: "/contact",
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCompanyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-obsidian-border bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sand/30 bg-obsidian-surface text-sand">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-bold tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-sage-light">
              NDOLA · ZAMBIA
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/#verticals"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-sand"
          >
            Solutions
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-sand"
          >
            Contact
          </Link>

          {/* Company Dropdown Tab (After Contact) */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCompanyOpen((prev) => !prev)}
              aria-expanded={companyOpen}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-sand"
            >
              <span>Company</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  companyOpen ? "rotate-180 text-sand" : ""
                }`}
              />
            </button>

            {companyOpen && (
              <div className="absolute right-0 top-full w-68 pt-1">
                <div className="rounded-xl border border-obsidian-border bg-obsidian-surface p-2 shadow-2xl">
                  {companyLinks.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      onClick={() => setCompanyOpen(false)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-obsidian"
                    >
                      <span className="block text-sm font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-muted">
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sand px-4 py-2 text-xs font-semibold text-obsidian transition-opacity hover:opacity-90"
          >
            Request Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-obsidian-border bg-obsidian-surface p-2 text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-obsidian-border bg-obsidian px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-2">
            <Link
              href="/#verticals"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-obsidian-surface hover:text-sand"
            >
              Solutions
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-obsidian-surface hover:text-sand"
            >
              Contact
            </Link>

            {/* Mobile Company Group */}
            <div className="border-t border-obsidian-border pt-2">
              <p className="px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sand">
                Company
              </p>
              <div className="mt-1 space-y-1">
                {companyLinks.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-obsidian-surface hover:text-sand"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sand px-4 py-2.5 text-xs font-semibold text-obsidian"
            >
              Request Project Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;