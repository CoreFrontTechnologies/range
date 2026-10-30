import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { servicesData } from "@/data/services";
import { ArrowUpRight, ShieldCheck, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-range-border bg-range-charcoal text-range-ivory pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-range-border">
          {/* Column 1: Brand & Philosophy (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-range-ivory-dim leading-relaxed max-w-sm mt-3">
              Range is a performance marketing practice focused on diagnosing and improving the relationship between advertising expenditure, lead generation, landing-page conversion, sales qualification and revenue growth.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-mono text-range-lime uppercase tracking-wider block">
                Primary Positioning
              </span>
              <p className="text-xs text-range-ivory-dim font-medium italic mt-1 border-l-2 border-range-lime pl-3 py-0.5">
                "Performance marketing built around qualified demand, measurable economics and decisions you can defend."
              </p>
            </div>
            <div className="pt-2 text-xs text-range-muted font-mono">
              Central Philosophy: <span className="text-range-ivory">Understand what is being measured before increasing what is being spent.</span>
            </div>
          </div>

          {/* Column 2: Core Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-range-lime font-semibold">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-xs">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-range-ivory-dim hover:text-range-lime transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{service.shortTitle}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation & Method (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-range-lime font-semibold">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/approach" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Industries & Use Cases
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Illustrative Scenario
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Insights & Articles
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  About Range
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Questions & Answers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-range-ivory-dim hover:text-range-lime transition-colors">
                  Growth Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Corporate Entity (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-range-lime font-semibold">
              Corporate Governance
            </h4>
            <div className="text-xs text-range-ivory-dim space-y-2.5">
              <p className="leading-snug">
                Range is a commercial brand operated by <strong className="text-range-ivory">Nxtfluencez LLC</strong>, registered in Delaware, United States.
              </p>
              <div className="flex items-start gap-1.5 text-[11px] text-range-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-range-muted mt-0.5" />
                <address className="not-italic leading-tight">
                  8 The Green<br />
                  STE A<br />
                  Dover, DE 19901<br />
                  United States
                </address>
              </div>
              <p className="text-[10px] text-range-muted-dark italic">
                (Registered corporate address; not open for visitor or walk-in inquiries).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar with copyright and compliance links */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-range-muted">
          <p className="font-mono">
            © {currentYear} RANGE / Nxtfluencez LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-range-lime transition-colors">
              Privacy & Legal Notice
            </Link>
            <Link href="/faq" className="hover:text-range-lime transition-colors">
              Operational FAQs
            </Link>
            <Link href="/contact" className="hover:text-range-lime transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
