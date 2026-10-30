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
  Calendar,
  Layers,
  FileCheck2,
  ShieldCheck,
  Scale,
  TrendingUp,
  Info,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Illustrative Pilot Scenario | B2B Lead Generation",
  description:
    "An analytical demonstration of a six-week B2B lead-generation pilot illustrating measurement discipline, qualification rules, and true unit economics.",
};

export default function WorkPage() {
  const { parameters, timeline, audienceStructure, landingPageStructure, qualificationRule, whatRealCaseStudyRequires } =
    illustrativeCaseStudy;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header with Mandatory Transparency Alert */}
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="warning" size="md">
            Illustrative Pilot Scenario
          </Badge>
          <span className="font-mono text-xs text-range-muted">
            Methodological Demonstration
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-range-ivory tracking-tight leading-tight">
          {illustrativeCaseStudy.title}
        </h1>

        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          {illustrativeCaseStudy.subtitle}
        </p>

        {/* Prominent Framing Banner */}
        <div className="p-4.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs sm:text-sm text-amber-200 space-y-2 mt-4">
          <div className="flex items-center gap-2 font-bold text-amber-300 uppercase tracking-wider font-mono">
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
          <div className="rounded-xl border border-range-border bg-range-obsidian p-7 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-range-ivory">
              Scenario Context & Hypothesis
            </h2>
            <p className="text-sm sm:text-base text-range-ivory-dim leading-relaxed">
              {illustrativeCaseStudy.context}
            </p>
            <p className="text-sm text-range-ivory-dim leading-relaxed">
              Rather than attempting to achieve the lowest possible headline cost-per-lead by stripping friction from forms, the pilot established a rigorous four-point qualification rubric to protect senior consultative time and verify downstream economic viability.
            </p>
          </div>

          {/* Qualification Rubric Architecture */}
          <div className="rounded-xl border border-range-border bg-range-surface p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-range-border pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-range-lime font-bold">
                The Qualification Rule Applied
              </span>
              <span className="text-[11px] font-mono text-range-muted">Pre-Agreed Standard</span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-base font-bold text-range-ivory">
                {qualificationRule.ruleName}
              </h3>
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase text-range-muted block">
                  Mandatory Inclusion Criteria:
                </span>
                <ul className="space-y-1.5 text-xs text-range-ivory-dim">
                  {qualificationRule.criteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-range-lime shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-range-border/50">
                <span className="text-[11px] font-mono uppercase text-amber-300/80 block">
                  Automated Disqualification Reasons:
                </span>
                <ul className="space-y-1.5 text-xs text-range-ivory-dim">
                  {qualificationRule.disqualificationReasons.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-mono text-xs shrink-0">✕</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Structural Parameters Summary (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-range-border bg-range-surface p-7 space-y-6">
          <h3 className="font-display text-lg font-bold text-range-ivory border-b border-range-border pb-3">
            Pilot Configuration Parameters
          </h3>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Pilot Duration:</span>
              <span className="text-range-ivory font-bold">{parameters.pilotLengthWeeks} Weeks</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Media Expenditure:</span>
              <span className="text-range-ivory font-bold">{formatCurrency(parameters.mediaSpend)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Agency / Retainer Fees:</span>
              <span className="text-amber-300 font-bold">{parameters.agencyFees}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Audience Groups:</span>
              <span className="text-range-ivory font-bold">{parameters.audienceGroups} Isolated Tiers</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Landing Page Variants:</span>
              <span className="text-range-ivory font-bold">{parameters.landingPageVariants} Tested Structures</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Raw Form Submissions:</span>
              <span className="text-range-ivory font-bold">{formatNumber(parameters.formSubmissions)} Fills</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Accepted Qualified Leads:</span>
              <span className="text-range-lime font-bold">{formatNumber(parameters.qualifiedLeads)} Leads</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Cost Per Submission (CPS):</span>
              <span className="text-range-ivory font-bold">{formatCurrency(parameters.costPerSubmission)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-range-border/50">
              <span className="text-range-muted">Sales Acceptance Rate:</span>
              <span className="text-range-lime font-bold">{formatPercent(parameters.qualifiedLeadRate)}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-range-lime">Media Cost / Qualified Lead:</span>
              <span className="text-range-lime font-bold">{formatCurrency(parameters.mediaCostPerQualifiedLead)}</span>
            </div>
          </div>

          <div className="p-3.5 rounded bg-range-obsidian border border-range-border text-[11px] text-range-muted space-y-1">
            <span className="text-range-ivory font-bold block">Important Exclusion Note:</span>
            <p>
              No closed revenue or return on ad spend (ROAS) is stated because B2B sales cycles typically exceed six weeks. Estimating premature closed revenue would violate analytical integrity.
            </p>
          </div>
        </div>
      </div>

      {/* Six-Week Phased Timeline */}
      <div className="rounded-2xl border border-range-border bg-range-obsidian p-8 lg:p-12 space-y-8">
        <div>
          <Badge variant="lime" size="sm" className="mb-2">
            Execution Progression
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
            Six-Week Pilot Phase Breakdown
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {timeline.map((phase, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-range-border bg-range-surface p-6 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-range-lime font-bold">{phase.week}</span>
                  <span className="text-[10px] font-mono text-range-muted uppercase border border-range-border px-1.5 py-0.5 rounded">
                    Phase 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-range-ivory">
                  {phase.phase}
                </h3>
                <p className="text-xs text-range-ivory-dim leading-relaxed mt-2 mb-4">
                  {phase.focus}
                </p>
              </div>

              <div className="pt-3 border-t border-range-border/60">
                <span className="font-mono text-[10px] uppercase text-range-muted block mb-2">
                  Operational Milestones:
                </span>
                <ul className="space-y-1.5 text-xs text-range-ivory-dim">
                  {phase.actions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-range-lime font-mono text-xs">•</span>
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
      <div className="rounded-2xl border border-range-border bg-range-surface p-8 lg:p-12 space-y-8">
        <div className="max-w-3xl">
          <Badge variant="lime" size="sm" className="mb-2">
            Professional Governance
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
            What Evidence Would Be Needed to Publish a Real Client Case Study?
          </h2>
          <p className="text-sm sm:text-base text-range-ivory-dim mt-2 leading-relaxed">
            The marketing industry is flooded with unverified case studies boasting "10x ROAS" with zero audited financial proof. Range adheres to strict evidentiary standards before real results can ever be made public.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatRealCaseStudyRequires.map((req, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-range-border bg-range-obsidian p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-range-lime">
                <Scale className="h-4 w-4 shrink-0" />
                <h3 className="font-display text-sm font-bold text-range-ivory">
                  {req.requirement}
                </h3>
              </div>
              <p className="text-xs text-range-ivory-dim leading-relaxed">
                {req.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion Section */}
      <div className="rounded-xl border border-range-lime/30 bg-range-obsidian p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
          Want This Level of Analytical Rigor in Your Campaigns?
        </h3>
        <p className="text-sm text-range-ivory-dim max-w-xl mx-auto">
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
