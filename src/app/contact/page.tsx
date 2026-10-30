import React from "react";
import { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { LeadEconomicsCalculator } from "@/components/calculator/LeadEconomicsCalculator";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Shield, Clock, HelpCircle, FileText } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Growth Consultation & Commercial Inquiry",
  description:
    "Initiate a performance marketing and revenue-growth diagnostic with Range. Model your lead economics or submit details regarding your advertising accounts.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-24">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="lime" size="md">
          Commercial Engagement
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          Discuss a <span className="text-range-lime">Growth Plan</span>.
        </h1>
        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          Range evaluates inquiries from performance and growth leaders, founders, sales directors, and budget owners seeking defensible advertising economics and reliable lead qualification.
        </p>
      </div>

      {/* Main Grid: Form (7 cols) + Context & Entity (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Contact Form */}
        <div className="lg:col-span-8">
          <ContactForm />
        </div>

        {/* Right: Engagement Guidelines & Entity Disclosure */}
        <div className="lg:col-span-4 space-y-6">
          {/* Engagement Prerequisites */}
          <div className="rounded-xl border border-range-border bg-range-obsidian p-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-range-lime font-bold block">
              Inquiry Review Criteria
            </span>
            <h3 className="font-display text-base font-bold text-range-ivory">
              What We Need to Understand
            </h3>
            <ul className="space-y-3 text-xs text-range-ivory-dim">
              <li className="flex items-start gap-2">
                <span className="text-range-lime font-mono">•</span>
                <span>The economic unit structure of your core commercial offer.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-range-lime font-mono">•</span>
                <span>Existing monthly media allocation across paid search and paid social.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-range-lime font-mono">•</span>
                <span>Current sales acceptance criteria and CRM handoff protocols.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-range-lime font-mono">•</span>
                <span>Where the primary breakdown currently occurs (traffic, form friction, or lead quality).</span>
              </li>
            </ul>
          </div>

          {/* Operational Standards Notice */}
          <div className="rounded-xl border border-range-border bg-range-surface p-6 space-y-3 text-xs text-range-ivory-dim">
            <div className="flex items-center gap-2 text-range-ivory font-bold">
              <Clock className="h-4 w-4 text-range-lime" />
              <span>Response & Review Protocol</span>
            </div>
            <p className="leading-relaxed">
              Range does not commit to an automated response window or provide unpaid speculative audits. Submissions are reviewed directly by senior practice leadership against current diagnostic capacity.
            </p>
          </div>

          {/* Legal Operator Entity */}
          <div className="rounded-xl border border-range-border bg-range-surface p-6 space-y-3 text-xs text-range-muted">
            <span className="font-mono text-range-ivory font-bold uppercase text-[11px] block">
              Legal Operating Entity:
            </span>
            <p className="leading-relaxed text-range-ivory-dim">
              Range is a commercial brand of <strong>Nxtfluencez LLC</strong>, a Delaware limited liability company.
            </p>
            <div className="flex items-start gap-2 pt-1 font-mono text-[11px]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-range-lime mt-0.5" />
              <address className="not-italic text-range-ivory">
                8 The Green, STE A<br />
                Dover, DE 19901<br />
                United States
              </address>
            </div>
            <p className="text-[10px] text-range-muted-dark italic pt-1">
              Registered corporate agent address; not a visitor office.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Tool Section */}
      <div className="pt-12 border-t border-range-border space-y-8">
        <div className="max-w-3xl">
          <Badge variant="lime" size="sm" className="mb-2">
            Optional Diagnostic Tool
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
            Model Your Commercial Unit Economics Before Inquiring
          </h2>
          <p className="text-sm text-range-ivory-dim mt-2 leading-relaxed">
            Use our interactive lead-economics calculator to examine the difference between your platform-reported form submissions, qualified leads, and fully loaded acquisition costs.
          </p>
        </div>

        <LeadEconomicsCalculator />
      </div>
    </div>
  );
}
