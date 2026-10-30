"use client";

import React, { useState } from "react";
import { ArrowRight, Layers, CheckCircle2, ShieldAlert, BarChart3, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface Stage {
  id: string;
  stepNumber: string;
  shortName: string;
  fullName: string;
  category: "Platform Metric" | "Digital Event" | "Commercial Asset" | "Enterprise Revenue";
  metricType: string;
  statusBadge: string;
  recordedIn: string;
  benchmarkValue: string;
  costMetric: string;
  description: string;
  divergenceRisk: string;
  rangeCorrection: string;
}

const stages: Stage[] = [
  {
    id: "media-spend",
    stepNumber: "01",
    shortName: "Ad Spend",
    fullName: "Paid Media Capital",
    category: "Platform Metric",
    metricType: "Cash Outflow",
    statusBadge: "AUDITED",
    recordedIn: "Google / Meta Ads",
    benchmarkValue: "$18,000",
    costMetric: "Direct Media",
    description: "Capital deployed across auction networks under strict match-type boundaries and negative lists.",
    divergenceRisk: "Platforms consume budgets by seeking the easiest inventory rather than highest buyer intent.",
    rangeCorrection: "Exclude display network expansion and auto-apply recommendations.",
  },
  {
    id: "clicks-visits",
    stepNumber: "02",
    shortName: "Ad Visits",
    fullName: "High-Intent Traffic",
    category: "Platform Metric",
    metricType: "Traffic Volume",
    statusBadge: "FILTERED",
    recordedIn: "Server Log Telemetry",
    benchmarkValue: "14,200",
    costMetric: "$1.26 CPC",
    description: "Incoming traffic navigating to dedicated, single-purpose landing pages matched 1:1 with query intent.",
    divergenceRisk: "Click volume is routinely inflated by accidental taps, broad-match bleed, and low-dwell bots.",
    rangeCorrection: "Verify dwell time and first-party server-side click IDs before tracking events.",
  },
  {
    id: "form-submissions",
    stepNumber: "03",
    shortName: "Submissions",
    fullName: "Raw Form Submissions",
    category: "Digital Event",
    metricType: "Digital Action",
    statusBadge: "RAW CAPTURE",
    recordedIn: "Landing Page Forms",
    benchmarkValue: "600 Fills",
    costMetric: "$30.00 CPS",
    description: "Digital form events triggered on landing pages. Contains both buyers and unvetted inquiries.",
    divergenceRisk: "Dashboards celebrate declining cost per submission while 85% of fills fail sales criteria.",
    rangeCorrection: "Embed non-negotiable qualification fields to screen out invalid leads at the point of capture.",
  },
  {
    id: "qualified-leads",
    stepNumber: "04",
    shortName: "Qualified Demand",
    fullName: "Sales-Accepted Inquiries",
    category: "Commercial Asset",
    metricType: "Sales Accepted",
    statusBadge: "VERIFIED",
    recordedIn: "CRM Pipeline (SALs)",
    benchmarkValue: "90 Leads",
    costMetric: "$200.00 CPQL",
    description: "Inquiries verified against written firmographic, budget, authority, and timeline rules.",
    divergenceRisk: "Without written qualification rules, sales teams waste consultative hours disqualifying spam.",
    rangeCorrection: "Enforce co-signed Sales Acceptance Criteria and 4-hour outreach response SLAs.",
  },
  {
    id: "pipeline-sales",
    stepNumber: "05",
    shortName: "Closed Revenue",
    fullName: "Defensible Revenue",
    category: "Enterprise Revenue",
    metricType: "Cash Receipts",
    statusBadge: "GENERAL LEDGER",
    recordedIn: "Bank Deposits / ERP",
    benchmarkValue: "Closed-Won",
    costMetric: "Contribution Margin",
    description: "Executed commercial contracts and cash receipts recognized in the general ledger.",
    divergenceRisk: "Attempting to claim instant ROAS on multi-month B2B cycles produces fabricated attribution.",
    rangeCorrection: "Track mature cohort economics and calculate genuine contribution margin after all costs.",
  },
];

export function HeroFunnelVisual() {
  const [activeStage, setActiveStage] = useState<Stage>(stages[3]); // Default to Qualified Demand

  return (
    <div className="w-full max-w-full rounded-2xl border border-[#2B2824] bg-[#161514] p-5 sm:p-6 text-white shadow-2xl relative overflow-hidden">
      {/* Top Header: Mailwright style SAMPLE DATA banner */}
      <div className="border-b border-[#2C2925] pb-4 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#B35022] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#D8CFBE] font-bold">
              SAMPLE TELEMETRY
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase text-[#9C948A] px-2 py-0.5 rounded bg-[#24211D] border border-[#332E29]">
            Live diagnostic model • Zero vanity metrics
          </span>
        </div>
      </div>

      {/* Pill selection tabs — Mailwright style pills that wrap comfortably without horizontal squishing */}
      <div className="mb-5">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#9C948A] mb-2.5">
          Select Stage to Inspect Telemetry:
        </span>
        <div className="flex flex-wrap gap-2">
          {stages.map((stage) => {
            const isSelected = activeStage.id === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 flex items-center gap-1.5",
                  isSelected
                    ? "bg-[#B35022] text-white shadow-terracotta-sm font-semibold"
                    : "bg-[#25221F] text-[#D8CFBE] hover:bg-[#322D29] hover:text-white border border-[#3A342E]"
                )}
              >
                <span className="font-mono text-[10px] opacity-75">{stage.stepNumber}</span>
                <span>{stage.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Chips Row */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase bg-[#25221F] text-[#FAF7F2] border border-[#3A342E]">
          NODE: {activeStage.stepNumber} / 05
        </span>
        <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase bg-[#B35022]/20 text-[#E87A46] border border-[#B35022]/40 font-bold">
          {activeStage.statusBadge}
        </span>
        <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase bg-[#25221F] text-[#9C948A]">
          {activeStage.metricType}
        </span>
      </div>

      {/* Main Inspection Container (Mailwright style inner preview box) */}
      <div className="rounded-xl border border-[#2F2B26] bg-[#201D1A] p-4 sm:p-5 space-y-4">
        {/* Title and Telemetry Metric */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2C2824] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#B35022] font-semibold block">
              {activeStage.category}
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FAF7F2]">
              {activeStage.fullName}
            </h4>
          </div>
          <div className="text-left sm:text-right">
            <span className="font-mono text-base sm:text-lg font-bold text-white block">
              {activeStage.benchmarkValue}
            </span>
            <span className="font-mono text-[10px] text-[#D8CFBE]">
              {activeStage.costMetric}
            </span>
          </div>
        </div>

        {/* Operational Scope */}
        <div>
          <span className="font-mono text-[10px] uppercase text-[#9C948A] block mb-1">
            Operational Definition & Source:
          </span>
          <p className="text-xs text-[#E8E2D7] leading-relaxed">
            {activeStage.description} Recorded in: <strong className="text-white font-mono">{activeStage.recordedIn}</strong>.
          </p>
        </div>

        {/* Common Measurement Distortion vs Range Correction */}
        <div className="rounded-lg bg-[#181614] border border-[#2B2723] p-3 space-y-2 text-xs">
          <div>
            <span className="font-mono text-[10px] uppercase text-[#E5A869] font-bold block mb-0.5 flex items-center gap-1">
              <ShieldAlert className="h-3 w-3 shrink-0" />
              Common Measurement Distortion:
            </span>
            <p className="text-[#CFC6B8] leading-normal text-[11px]">
              {activeStage.divergenceRisk}
            </p>
          </div>
          <div className="pt-2 border-t border-[#26231F]">
            <span className="font-mono text-[10px] uppercase text-[#88C784] font-bold block mb-0.5 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 shrink-0" />
              Range Defensible Action:
            </span>
            <p className="text-white leading-normal text-[11px] font-medium">
              {activeStage.rangeCorrection}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer Axiom */}
      <div className="mt-4 pt-3 border-t border-[#292521] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#9C948A]">
        <span>First-Party Telemetry Pipeline</span>
        <span className="text-[#D8CFBE]">
          "Understand what is being measured before increasing what is being spent."
        </span>
      </div>
    </div>
  );
}
