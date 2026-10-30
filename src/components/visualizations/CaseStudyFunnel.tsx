import React from "react";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import { illustrativeCaseStudy } from "@/data/caseStudy";
import { AlertCircle, CheckCircle2, TrendingUp, Info } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function CaseStudyFunnel() {
  const { parameters } = illustrativeCaseStudy;

  return (
    <div className="rounded-xl border border-range-border bg-range-obsidian p-6 md:p-8">
      {/* Title & Disclaimer Header */}
      <div className="border-b border-range-border pb-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <Badge variant="warning" size="sm">
            Fictional Illustrative Scenario
          </Badge>
          <span className="font-mono text-xs text-range-muted">
            Duration: {parameters.pilotLengthWeeks} Weeks • B2B Technical Advisory
          </span>
        </div>
        <h3 className="font-display text-xl md:text-2xl font-bold text-range-ivory">
          Pilot Performance Telemetry & Conversion Funnel
        </h3>
        <p className="text-xs md:text-sm text-range-muted mt-1">
          Strictly bounded dataset illustrating the divergence between platform submission counts and sales-qualified inquiry economics.
        </p>
      </div>

      {/* KPI Metric Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="rounded border border-range-border bg-range-surface p-4">
          <span className="text-[11px] font-mono text-range-muted block uppercase">
            Total Media Spend
          </span>
          <div className="mt-1 font-display text-2xl font-bold text-range-ivory">
            {formatCurrency(parameters.mediaSpend)}
          </div>
          <span className="text-[10px] text-range-muted block mt-1">
            Media only; agency fees excluded
          </span>
        </div>

        <div className="rounded border border-range-border bg-range-surface p-4">
          <span className="text-[11px] font-mono text-range-muted block uppercase">
            Form Submissions
          </span>
          <div className="mt-1 font-display text-2xl font-bold text-range-ivory">
            {formatNumber(parameters.formSubmissions)}
          </div>
          <span className="text-[10px] text-range-muted block mt-1">
            Total digital form completions
          </span>
        </div>

        <div className="rounded border border-range-border bg-range-surface p-4">
          <span className="text-[11px] font-mono text-range-muted block uppercase">
            Qualified Leads (SALs)
          </span>
          <div className="mt-1 font-display text-2xl font-bold text-range-lime">
            {formatNumber(parameters.qualifiedLeads)}
          </div>
          <span className="text-[10px] text-range-lime block mt-1 font-medium">
            15% Qualification Rate
          </span>
        </div>

        <div className="rounded border border-range-lime/30 bg-range-surface p-4">
          <span className="text-[11px] font-mono text-range-lime block uppercase">
            Media Cost / Qualified Lead
          </span>
          <div className="mt-1 font-display text-2xl font-bold text-range-lime">
            {formatCurrency(parameters.mediaCostPerQualifiedLead)}
          </div>
          <span className="text-[10px] text-range-muted block mt-1">
            Calculated as: $18,000 ÷ 90
          </span>
        </div>
      </div>

      {/* Funnel Step Visualization */}
      <div className="space-y-4 mb-8">
        <h4 className="text-xs font-mono uppercase tracking-wider text-range-muted">
          Conversion Progression & Funnel Attenuation
        </h4>

        {/* Step 1: Form Submissions */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-range-ivory font-medium">1. Form Submissions (Reported Conversions)</span>
            <span className="text-range-ivory-dim font-bold">{formatNumber(parameters.formSubmissions)} Submissions • {formatCurrency(parameters.costPerSubmission)} Cost/Sub</span>
          </div>
          <div className="h-6 w-full rounded bg-range-surface overflow-hidden border border-range-border">
            <div className="h-full bg-range-muted/60 transition-all duration-500 flex items-center px-3 text-[11px] font-mono text-range-charcoal font-bold" style={{ width: "100%" }}>
              100% of Form Interactions
            </div>
          </div>
        </div>

        {/* Step 2: Qualified Leads */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-range-lime font-medium">2. Qualified Inquiries (Meeting Written Rubric)</span>
            <span className="text-range-lime font-bold">{formatNumber(parameters.qualifiedLeads)} Leads (15%) • {formatCurrency(parameters.mediaCostPerQualifiedLead)} Cost/Qual</span>
          </div>
          <div className="h-6 w-full rounded bg-range-surface overflow-hidden border border-range-border">
            <div className="h-full bg-range-lime transition-all duration-500 flex items-center px-3 text-[11px] font-mono text-range-charcoal font-bold" style={{ width: "15%" }}>
              15%
            </div>
          </div>
        </div>

        {/* Step 3: Unqualified Volume */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-range-muted">
            <span>3. Disqualified Inquiries (Filtered Out by Criteria)</span>
            <span>{formatNumber(parameters.formSubmissions - parameters.qualifiedLeads)} Inquiries (85% Disqualified)</span>
          </div>
          <div className="h-3 w-full rounded bg-range-surface overflow-hidden border border-range-border">
            <div className="h-full bg-amber-500/20" style={{ width: "85%" }} />
          </div>
        </div>
      </div>

      {/* Critical Analytical Interpretation Banner */}
      <div className="rounded-lg border border-range-border bg-range-surface/80 p-5 space-y-3">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-range-ivory">
          <Info className="h-4 w-4 text-range-lime" />
          <span>Defensible Interpretation Standards</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-range-ivory-dim">
          {illustrativeCaseStudy.criticalInterpretations.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-range-lime font-mono text-[11px] shrink-0 mt-0.5">•</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
