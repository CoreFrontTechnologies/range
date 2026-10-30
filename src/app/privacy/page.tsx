import React from "react";
import { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy, Security & Legal Notice",
  description:
    "Official corporate disclosures, data protection guidelines, and privacy notice for Range, a brand of Nxtfluencez LLC.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
      {/* Header */}
      <div className="space-y-4 border-b border-[#E5DDD0] pb-8">
        <Badge variant="terracotta" size="sm">
          Corporate Governance
        </Badge>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight leading-[1.15]">
          Privacy, Security & Legal Notice
        </h1>
        <p className="text-sm font-mono text-[#78716C]">
          Last Updated: October 2026 • Governing Entity: Nxtfluencez LLC (Delaware, USA)
        </p>
      </div>

      {/* Legal Review & Placeholder Disclaimer Banner */}
      <div className="p-5 rounded-xl border border-amber-500/30 bg-amber-50 text-xs sm:text-sm text-amber-900 space-y-2 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-amber-800 uppercase tracking-wider font-mono">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" />
          <span>Notice of Preliminary Legal Disclosures</span>
        </div>
        <p className="leading-relaxed">
          This document identifies the operational data practices currently implemented on this website. Where specific third-party analytics providers, CRM integrations, or data processing agreements are pending corporate confirmation by Nxtfluencez LLC, they are explicitly designated as <strong>[PENDING CORPORATE CONFIRMATION]</strong> and must be ratified by legal counsel prior to formal commercial launch.
        </p>
      </div>

      {/* Main Privacy Notice Sections */}
      <div className="space-y-10 text-sm text-[#57534E] leading-relaxed">
        {/* Section 1: Entity Information */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">1.</span>
            Data Controller & Legal Operator
          </h2>
          <p>
            This website and the commercial services provided under the brand name <strong>Range</strong> are operated by <strong>Nxtfluencez LLC</strong>, a limited liability company incorporated in the State of Delaware, United States.
          </p>
          <div className="p-4 rounded-xl border border-[#E5DDD0] bg-white text-xs font-mono space-y-1 shadow-sm">
            <p className="text-[#1C1917] font-semibold">Registered Office Address:</p>
            <p>Nxtfluencez LLC</p>
            <p>8 The Green, STE A</p>
            <p>Dover, DE 19901, United States</p>
            <p className="text-[#A8A29E] italic pt-1">
              *(Corporate registered agent address; not an open walk-in office or customer reception facility).*
            </p>
          </div>
        </section>

        {/* Section 2: Data Collection via Contact Form */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">2.</span>
            Commercial Inquiry & Contact Form Data
          </h2>
          <p>
            When visitors complete the growth consultation form on this website, we collect commercial business information provided voluntarily:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li>Full Name and Corporate / Business Email Address.</li>
            <li>Company Name, Website URL, and Business Sector Classification.</li>
            <li>Operational Context: advertising channels operated, monthly media budget ranges, and lead qualification mechanisms.</li>
            <li>Free-form descriptions of commercial challenges.</li>
          </ul>
          <p className="text-xs text-[#78716C]">
            <strong className="text-[#1C1917]">Security Warning:</strong> Visitors are strictly advised not to transmit proprietary customer lists, account passwords, banking details, or direct advertising platform credentials through web forms. Range requests technical account credentials only under executed Non-Disclosure Agreements (NDAs) via secure password managers.
          </p>
        </section>

        {/* Section 3: Technical Routing & Truth-in-Advertising Notice */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">3.</span>
            API Infrastructure & Inquiries Routing
          </h2>
          <p>
            The website contact form is engineered with a production API route (<code className="text-[#B35022] font-mono bg-stone-100 px-1 py-0.5 rounded">/api/contact</code>). In accordance with our commercial transparency standards, if external email relay credentials (<code className="text-[#B35022] font-mono bg-stone-100 px-1 py-0.5 rounded">RESEND_API_KEY</code>) are not actively provisioned in the hosting environment, the system returns a status code 503 and notifies the user that the submission pipeline is pending inbox configuration. Range does not simulate fake delivery success messages.
          </p>
        </section>

        {/* Section 4: Analytics and Cookies */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">4.</span>
            Cookies & Third-Party Telemetry Status
          </h2>
          <p>
            The technical deployment of third-party tracking scripts is currently subject to confirmation:
          </p>
          <div className="p-4 rounded-xl border border-[#E5DDD0] bg-white space-y-2 text-xs font-mono shadow-sm">
            <p>• Essential Cookies: Only technical session cookies required for web framework security and CSRF prevention.</p>
            <p>• Marketing / Tracking Pixels (Meta, Google, LinkedIn): <span className="text-[#B35022] font-semibold">[PENDING CORPORATE CONFIRMATION — NONE CURRENTLY LOADED]</span></p>
            <p>• Web Analytics Provider (e.g. Google Analytics / Plausible): <span className="text-[#B35022] font-semibold">[PENDING CORPORATE CONFIRMATION]</span></p>
          </div>
          <p className="text-xs text-[#78716C]">
            If third-party tracking scripts are activated in the future, Range will implement appropriate cookie consent controls compliant with applicable regulations (such as GDPR, CCPA, and Delaware online privacy requirements).
          </p>
        </section>

        {/* Section 5: Data Retention */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">5.</span>
            Data Retention & Access Rights
          </h2>
          <p>
            Commercial inquiries received are retained only for the duration necessary to evaluate business fit and establish consultative communication, unless a formal client agreement is executed. Individuals may request review, modification, or deletion of their submitted business contact information by submitting a written request to Nxtfluencez LLC at the registered corporate address.
          </p>
        </section>

        {/* Section 6: Commercial & Performance Disclaimers */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#1C1917] flex items-center gap-2">
            <span className="font-mono text-[#B35022] text-sm">6.</span>
            Commercial Representations & Warranties Disclaimer
          </h2>
          <p>
            Range does not provide legal, accounting, tax, or investment advice. Diagnostic calculations, interactive calculators, and illustrative pilot scenarios are provided solely for analytical demonstration. Past or illustrative performance models do not constitute a guarantee of future advertising auction pricing, sales qualification rates, or return on advertising expenditure.
          </p>
        </section>
      </div>

      {/* Closing Review Summary Box */}
      <div className="rounded-xl border border-[#E5DDD0] bg-white p-6 text-xs text-[#78716C] space-y-2 shadow-sm">
        <span className="font-mono text-[#B35022] font-semibold uppercase block text-[11px]">
          Pre-Publication Checklist for Legal Counsel:
        </span>
        <ul className="list-disc pl-5 space-y-1">
          <li>Confirm dedicated privacy inquiry email alias for Nxtfluencez LLC.</li>
          <li>Ratify final selections for analytics provider and cookie banner requirements.</li>
          <li>Review Delaware Online Privacy Protection Act (DOPPA) statutory references.</li>
        </ul>
      </div>
    </div>
  );
}
