import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { illustrativeCaseStudy } from "@/data/caseStudy";
import { CaseStudyFunnel } from "@/components/visualizations/CaseStudyFunnel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Scale,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Illustrative Pilot Scenario | B2B Lead Generation",
  description:
    "An analytical demonstration of a six-week B2B lead-generation pilot illustrating measurement discipline, qualification rules, and true unit economics.",
};

export default function WorkPage() {
  const { parameters, timeline, qualificationRule, whatRealCaseStudyRequires } =
    illustrativeCaseStudy;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16 bg-[#FAF7F2]">
      {/* Header with Mandatory Transparency Alert */}
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="warning" size="md">
            Illustrative Pilot Scenario
          </Badge>
          <span className="font-mono text-xs text-[#78716C]">
            Methodological Demonstration
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight leading-tight">
          {illustrativeCaseStudy.title}
        </h1>

        <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
          {illustrativeCaseStudy.subtitle}
        </p>

        {/* Prominent Framing Banner */}
        <div className="p-4.5 rounded-2xl border border-amber-200 bg-amber-50 text-xs sm:text-sm text-amber-900 space-y-2 mt-4">
          <div className="flex items-center gap-2 font-bold text-amber-800 uppercase tracking-wider font-mono">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Strict Disclosure of Fictional Nature</span>
          </div>
          <p className="leading-relaxed">
            {illustrativeCaseStudy.disclaimer} Range does not fabricate client stories or publish vanity case studies. This scenario exists solely to demonstrate the mathematical and operational rigor we apply to campaign measurement.
          </p>
        </div>
      </div>

      {/* Main Visual Funnel & Performance Grid */}
      <CaseStudyFunnel />

      {/* Narrative Context & Baseline Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
              Scenario Context & Hypothesis
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {illustrativeCaseStudy.context}
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Rather than attempting to achieve the lowest possible headline cost-per-lead by stripping friction from forms, the pilot established a rigorous four-point qualification rubric to protect senior consultative time and verify downstream economic viability.
            </p>
          </div>

          {/* Qualification Rubric Architecture */}
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-5 shadow-subtle-card">
            <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#B35022] font-bold">
                The Qualification Rule Applied
              </span>
              <span className="text-[11px] font-mono text-[#78716C]">Pre-Agreed Standard</span>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                {qualificationRule.ruleName}
              </h3>
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase text-[#78716C] font-bold block">
                  Mandatory Inclusion Criteria:
                </span>
                <ul className="space-y-1.5 text-xs text-[#44403C]">
                  {qualificationRule.criteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#B35022] shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E5DDD0]">
                <span className="text-[11px] font-mono uppercase text-amber-800 font-bold block">
                  Automated Disqualification Reasons:
                </span>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {qualificationRule.disqualificationReasons.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-700 font-mono text-xs shrink-0 font-bold">✕</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Structural Parameters Summary (5 cols) */}
        <div className="lg:col-span-5 rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-6 shadow-subtle-card">
          <h3 className="font-serif text-xl font-bold text-[#1C1917] border-b border-[#E5DDD0] pb-3">
            Pilot Configuration Parameters
          </h3>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Pilot Duration:</span>
              <span className="text-[#1C1917] font-bold">{parameters.pilotLengthWeeks} Weeks</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Media Expenditure:</span>
              <span className="text-[#1C1917] font-bold">{formatCurrency(parameters.mediaSpend)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Agency / Retainer Fees:</span>
              <span className="text-amber-800 font-bold">{parameters.agencyFees}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Audience Groups:</span>
              <span className="text-[#1C1917] font-bold">{parameters.audienceGroups} Isolated Tiers</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Landing Page Variants:</span>
              <span className="text-[#1C1917] font-bold">{parameters.landingPageVariants} Tested Structures</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Raw Form Submissions:</span>
              <span className="text-[#1C1917] font-bold">{formatNumber(parameters.formSubmissions)} Fills</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Accepted Qualified Leads:</span>
              <span className="text-[#B35022] font-bold">{formatNumber(parameters.qualifiedLeads)} Leads</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Cost Per Submission (CPS):</span>
              <span className="text-[#1C1917] font-bold">{formatCurrency(parameters.costPerSubmission)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#E5DDD0]/70">
              <span className="text-[#78716C]">Sales Acceptance Rate:</span>
              <span className="text-[#B35022] font-bold">{formatPercent(parameters.qualifiedLeadRate)}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#B35022] font-bold">Media Cost / Qualified Lead:</span>
              <span className="text-[#B35022] font-bold">{formatCurrency(parameters.mediaCostPerQualifiedLead)}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD0] text-[11px] text-[#78716C] space-y-1">
            <span className="text-[#1C1917] font-bold block">Important Exclusion Note:</span>
            <p>
              No closed revenue or return on ad spend (ROAS) is stated because B2B sales cycles typically exceed six weeks. Estimating premature closed revenue would violate analytical integrity.
            </p>
          </div>
        </div>
      </div>

      {/* Six-Week Phased Timeline */}
      <div className="rounded-3xl border border-[#E5DDD0] bg-white p-8 lg:p-12 space-y-8 shadow-subtle-card">
        <div>
          <Badge variant="lime" size="sm" className="mb-2">
            Execution Progression
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            Six-Week Pilot Phase Breakdown
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {timeline.map((phase, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-6 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-[#B35022] font-bold">{phase.week}</span>
                  <span className="text-[10px] font-mono text-[#78716C] uppercase border border-[#E0D8CB] bg-white px-2 py-0.5 rounded-full">
                    Phase 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                  {phase.phase}
                </h3>
                <p className="text-xs text-[#57534E] leading-relaxed mt-2 mb-4">
                  {phase.focus}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5DDD0]">
                <span className="font-mono text-[10px] uppercase text-[#78716C] font-bold block mb-2">
                  Operational Milestones:
                </span>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {phase.actions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#B35022] font-mono text-xs">•</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Crucial Section: What Real Case Studies Require */}
      <div className="rounded-3xl border border-[#E5DDD0] bg-white p-8 lg:p-12 space-y-8 shadow-subtle-card">
        <div className="max-w-3xl">
          <Badge variant="lime" size="sm" className="mb-2">
            Professional Governance
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            What Evidence Would Be Needed to Publish a Real Client Case Study?
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2 leading-relaxed">
            The marketing industry is flooded with unverified case studies boasting "10x ROAS" with zero audited financial proof. Range adheres to strict evidentiary standards before real results can ever be made public.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatRealCaseStudyRequires.map((req, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-[#B35022]">
                <Scale className="h-4 w-4 shrink-0" />
                <h3 className="font-serif text-base font-bold text-[#1C1917]">
                  {req.requirement}
                </h3>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {req.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion Section */}
      <div className="rounded-3xl border border-[#E5DDD0] bg-white p-8 sm:p-12 text-center space-y-4 shadow-subtle-card">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
          Want This Level of Analytical Rigor in Your Campaigns?
        </h3>
        <p className="text-sm text-[#57534E] max-w-xl mx-auto">
          Contact Range to structure a diagnostic pilot for your commercial offer, media spend, and qualification pipeline.
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Discuss a Growth Plan
          </Button>
        </div>
      </div>
    </div>
  );
}
