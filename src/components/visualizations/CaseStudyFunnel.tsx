import React from "react";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import { illustrativeCaseStudy } from "@/data/caseStudy";
import { AlertCircle, CheckCircle2, TrendingUp, Info } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function CaseStudyFunnel() {
  const { parameters } = illustrativeCaseStudy;

  return (
    <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 sm:p-8 lg:p-10 shadow-subtle-card">
      {/* Title & Disclaimer Header */}
      <div className="border-b border-[#E5DDD0] pb-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <Badge variant="warning" size="sm">
            Fictional Illustrative Scenario
          </Badge>
          <span className="font-mono text-xs text-[#78716C]">
            Duration: {parameters.pilotLengthWeeks} Weeks • B2B Technical Advisory
          </span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
          Pilot Performance Telemetry & Conversion Funnel
        </h3>
        <p className="text-xs sm:text-sm text-[#57534E] mt-1">
          Strictly bounded dataset illustrating the divergence between platform submission counts and sales-qualified inquiry economics.
        </p>
      </div>

      {/* KPI Metric Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-4">
          <span className="text-[11px] font-mono text-[#78716C] block uppercase font-bold">
            Total Media Spend
          </span>
          <div className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            {formatCurrency(parameters.mediaSpend)}
          </div>
          <span className="text-[10px] text-[#78716C] block mt-1">
            Media only; agency fees excluded
          </span>
        </div>

        <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-4">
          <span className="text-[11px] font-mono text-[#78716C] block uppercase font-bold">
            Form Submissions
          </span>
          <div className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            {formatNumber(parameters.formSubmissions)}
          </div>
          <span className="text-[10px] text-[#78716C] block mt-1">
            Total digital form completions
          </span>
        </div>

        <div className="rounded-xl border border-[#B35022]/30 bg-[#FAF7F2] p-4">
          <span className="text-[11px] font-mono text-[#B35022] block uppercase font-bold">
            Qualified Leads (SALs)
          </span>
          <div className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#B35022]">
            {formatNumber(parameters.qualifiedLeads)}
          </div>
          <span className="text-[10px] text-[#B35022] block mt-1 font-medium">
            15% Qualification Rate
          </span>
        </div>

        <div className="rounded-xl border border-[#B35022]/40 bg-[#FAF7F2] p-4">
          <span className="text-[11px] font-mono text-[#B35022] block uppercase font-bold">
            Media Cost / Qualified Lead
          </span>
          <div className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#B35022]">
            {formatCurrency(parameters.mediaCostPerQualifiedLead)}
          </div>
          <span className="text-[10px] text-[#78716C] block mt-1">
            Calculated as: $18,000 ÷ 90
          </span>
        </div>
      </div>

      {/* Funnel Step Visualization */}
      <div className="space-y-4 mb-8">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#78716C] font-bold">
          Conversion Progression & Funnel Attenuation
        </h4>

        {/* Step 1: Form Submissions */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#1C1917] font-semibold">1. Form Submissions (Reported Conversions)</span>
            <span className="text-[#57534E] font-bold">{formatNumber(parameters.formSubmissions)} Submissions • {formatCurrency(parameters.costPerSubmission)} Cost/Sub</span>
          </div>
          <div className="h-6 w-full rounded-full bg-[#F3EDE2] overflow-hidden border border-[#E0D8CB]">
            <div className="h-full bg-[#D6CABB] transition-all duration-500 flex items-center px-3 text-[11px] font-mono text-[#1C1917] font-bold" style={{ width: "100%" }}>
              100% of Form Interactions
            </div>
          </div>
        </div>

        {/* Step 2: Qualified Leads */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#B35022] font-semibold">2. Qualified Inquiries (Meeting Written Rubric)</span>
            <span className="text-[#B35022] font-bold">{formatNumber(parameters.qualifiedLeads)} Leads (15%) • {formatCurrency(parameters.mediaCostPerQualifiedLead)} Cost/Qual</span>
          </div>
          <div className="h-6 w-full rounded-full bg-[#F3EDE2] overflow-hidden border border-[#E0D8CB]">
            <div className="h-full bg-[#B35022] transition-all duration-500 flex items-center px-3 text-[11px] font-mono text-white font-bold" style={{ width: "15%" }}>
              15%
            </div>
          </div>
        </div>

        {/* Step 3: Unqualified Volume */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-[#78716C]">
            <span>3. Disqualified Inquiries (Filtered Out by Criteria)</span>
            <span>{formatNumber(parameters.formSubmissions - parameters.qualifiedLeads)} Inquiries (85% Disqualified)</span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#F3EDE2] overflow-hidden border border-[#E0D8CB]">
            <div className="h-full bg-amber-200" style={{ width: "85%" }} />
          </div>
        </div>
      </div>

      {/* Critical Analytical Interpretation Banner */}
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 font-serif text-base font-bold text-[#1C1917]">
          <Info className="h-4 w-4 text-[#B35022]" />
          <span>Defensible Interpretation Standards</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-[#57534E]">
          {illustrativeCaseStudy.criticalInterpretations.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#B35022] font-mono text-[11px] shrink-0 mt-0.5">•</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
