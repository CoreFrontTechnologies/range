import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { servicesData } from "@/data/services";
import { ArrowUpRight, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5DDD0] bg-[#F5EFE6] text-[#1C1917] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#E5DDD0]">
          {/* Column 1: Brand & Philosophy (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-[#57534E] leading-relaxed max-w-sm mt-3">
              Range is a performance marketing practice focused on diagnosing and improving the relationship between advertising expenditure, lead generation, landing-page conversion, sales qualification and revenue growth.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-mono text-[#B35022] uppercase tracking-wider block font-semibold">
                Primary Positioning
              </span>
              <p className="text-xs text-[#44403C] font-serif italic mt-1 border-l-2 border-[#B35022] pl-3 py-0.5">
                "Performance marketing built around qualified demand, measurable economics and decisions you can defend."
              </p>
            </div>
            <div className="pt-2 text-xs text-[#78716C] font-mono">
              Central Philosophy: <span className="text-[#1C1917] font-semibold">Understand what is being measured before increasing what is being spent.</span>
            </div>
          </div>

          {/* Column 2: Core Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#B35022] font-semibold">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-xs">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#57534E] hover:text-[#B35022] transition-colors inline-flex items-center gap-1 group font-medium"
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
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#B35022] font-semibold">
              Platform
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/services" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/approach" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Industries & Use Cases
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Illustrative Scenario
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Insights & Articles
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  About Range
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Questions & Answers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#57534E] hover:text-[#B35022] transition-colors">
                  Growth Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Corporate Entity (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#B35022] font-semibold">
              Corporate Governance
            </h4>
            <div className="text-xs text-[#57534E] space-y-2.5">
              <p className="leading-snug">
                Range is a commercial brand operated by <strong className="text-[#1C1917]">Nxtfluencez LLC</strong>, registered in Delaware, United States.
              </p>
              <div className="flex items-start gap-1.5 text-[11px] text-[#78716C]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B35022] mt-0.5" />
                <address className="not-italic leading-tight text-[#44403C]">
                  8 The Green<br />
                  STE A<br />
                  Dover, DE 19901<br />
                  United States
                </address>
              </div>
              <p className="text-[10px] text-[#A8A29E] italic">
                (Registered corporate address; not open for visitor or walk-in inquiries).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar with copyright and compliance links */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p className="font-mono">
            © {currentYear} RANGE / Nxtfluencez LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-medium">
            <Link href="/privacy" className="hover:text-[#B35022] transition-colors">
              Privacy & Legal Notice
            </Link>
            <Link href="/faq" className="hover:text-[#B35022] transition-colors">
              Operational FAQs
            </Link>
            <Link href="/contact" className="hover:text-[#B35022] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
