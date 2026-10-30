import React from "react";
import { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, AlertCircle, MapPin, FileText, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy, Security & Legal Notice",
  description:
    "Official corporate disclosures, data protection guidelines, and privacy notice for Range, a brand of Nxtfluencez LLC.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
      {/* Header */}
      <div className="space-y-4 border-b border-range-border pb-8">
        <Badge variant="lime" size="sm">
          Corporate Governance
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-range-ivory tracking-tight">
          Privacy, Security & Legal Notice
        </h1>
        <p className="text-sm font-mono text-range-muted">
          Last Updated: October 2026 • Governing Entity: Nxtfluencez LLC (Delaware, USA)
        </p>
      </div>

      {/* Legal Review & Placeholder Disclaimer Banner */}
      <div className="p-5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-xs sm:text-sm text-amber-200 space-y-2">
        <div className="flex items-center gap-2 font-bold text-amber-300 uppercase tracking-wider font-mono">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Notice of Preliminary Legal Disclosures</span>
        </div>
        <p className="leading-relaxed">
          This document identifies the operational data practices currently implemented on this website. Where specific third-party analytics providers, CRM integrations, or data processing agreements are pending corporate confirmation by Nxtfluencez LLC, they are explicitly designated as <strong>[PENDING CORPORATE CONFIRMATION]</strong> and must be ratified by legal counsel prior to formal commercial launch.
        </p>
      </div>

      {/* Main Privacy Notice Sections */}
      <div className="space-y-10 text-sm text-range-ivory-dim leading-relaxed">
        {/* Section 1: Entity Information */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">1.</span>
            Data Controller & Legal Operator
          </h2>
          <p>
            This website and the commercial services provided under the brand name <strong>Range</strong> are operated by <strong>Nxtfluencez LLC</strong>, a limited liability company incorporated in the State of Delaware, United States.
          </p>
          <div className="p-4 rounded border border-range-border bg-range-surface text-xs font-mono space-y-1">
            <p className="text-range-ivory font-bold">Registered Office Address:</p>
            <p>Nxtfluencez LLC</p>
            <p>8 The Green, STE A</p>
            <p>Dover, DE 19901, United States</p>
            <p className="text-range-muted italic pt-1">
              *(Corporate registered agent address; not an open walk-in office or customer reception facility).*
            </p>
          </div>
        </section>

        {/* Section 2: Data Collection via Contact Form */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">2.</span>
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
          <p className="text-xs text-range-muted">
            <strong>Security Warning:</strong> Visitors are strictly advised not to transmit proprietary customer lists, account passwords, banking details, or direct advertising platform credentials through web forms. Range requests technical account credentials only under executed Non-Disclosure Agreements (NDAs) via secure password managers.
          </p>
        </section>

        {/* Section 3: Technical Implementation Status of Submissions */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">3.</span>
            Form Processing & Delivery Architecture
          </h2>
          <p>
            The website contact form is engineered with a production API route (<code className="text-range-lime font-mono">/api/contact</code>). In accordance with our commercial transparency standards, if external email relay credentials (<code className="text-range-lime font-mono">RESEND_API_KEY</code>) are not actively provisioned in the hosting environment, the system returns a status code 503 and notifies the user that the submission pipeline is pending inbox configuration. Range does not simulate fake delivery success messages.
          </p>
        </section>

        {/* Section 4: Analytics and Cookies */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">4.</span>
            Cookies & Third-Party Telemetry Status
          </h2>
          <p>
            The technical deployment of third-party tracking scripts is currently subject to confirmation:
          </p>
          <div className="p-4 rounded border border-range-border bg-range-surface space-y-2 text-xs font-mono">
            <p>• Essential Cookies: Only technical session cookies required for web framework security and CSRF prevention.</p>
            <p>• Marketing / Tracking Pixels (Meta, Google, LinkedIn): <span className="text-amber-300 font-bold">[PENDING CORPORATE CONFIRMATION — NONE CURRENTLY LOADED]</span></p>
            <p>• Web Analytics Provider (e.g. Google Analytics / Plausible): <span className="text-amber-300 font-bold">[PENDING CORPORATE CONFIRMATION]</span></p>
          </div>
          <p className="text-xs text-range-ivory-dim">
            If third-party tracking scripts are activated in the future, Range will implement appropriate cookie consent controls compliant with applicable regulations (such as GDPR, CCPA, and Delaware online privacy requirements).
          </p>
        </section>

        {/* Section 5: Data Retention */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">5.</span>
            Data Retention & Access Rights
          </h2>
          <p>
            Commercial inquiries received are retained only for the duration necessary to evaluate business fit and establish consultative communication, unless a formal client agreement is executed. Individuals may request review, modification, or deletion of their submitted business contact information by submitting a written request to Nxtfluencez LLC at the registered corporate address.
          </p>
        </section>

        {/* Section 6: Commercial & Performance Disclaimers */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-range-ivory flex items-center gap-2">
            <span className="font-mono text-range-lime text-sm">6.</span>
            Commercial Representations & Warranties Disclaimer
          </h2>
          <p>
            Range does not provide legal, accounting, tax, or investment advice. Diagnostic calculations, interactive calculators, and illustrative pilot scenarios are provided solely for analytical demonstration. Past or illustrative performance models do not constitute a guarantee of future advertising auction pricing, sales qualification rates, or return on advertising expenditure.
          </p>
        </section>
      </div>

      {/* Closing Review Summary Box */}
      <div className="rounded-xl border border-range-border bg-range-obsidian p-6 text-xs text-range-muted space-y-2">
        <span className="font-mono text-range-lime font-bold uppercase block text-[11px]">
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
