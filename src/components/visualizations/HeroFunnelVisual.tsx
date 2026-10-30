"use client";

import React, { useState } from "react";
import { ArrowRight, Layers, ShieldCheck, CheckCircle2, TrendingUp, BarChart3, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Stage {
  id: string;
  name: string;
  category: "Platform Metric" | "Digital Event" | "Commercial Asset" | "Enterprise Revenue";
  description: string;
  divergenceRisk: string;
  metricType: string;
  color: string;
}

const stages: Stage[] = [
  {
    id: "media-spend",
    name: "Paid Media Capital",
    category: "Platform Metric",
    description: "Capital deployed across auction networks (Search, Social, Programmatic).",
    divergenceRisk: "Platforms consume budgets by seeking the easiest inventory, not highest buyer intent.",
    metricType: "Cash Outflow",
    color: "#8892A8",
  },
  {
    id: "clicks-visits",
    name: "Ad Clicks & Visits",
    category: "Platform Metric",
    description: "Incoming traffic navigating to designated conversion landing pages.",
    divergenceRisk: "Click volume can be inflated by broad matches, accidental taps, and low-dwell bots.",
    metricType: "Traffic Volume",
    color: "#8892A8",
  },
  {
    id: "form-submissions",
    name: "Raw Submissions",
    category: "Digital Event",
    description: "Digital form events triggered on landing pages (Contact, Demo, Download).",
    divergenceRisk: "Dashboards treat all form completions as equal 'Leads' regardless of viability.",
    metricType: "Conversion Event",
    color: "#F6F5F0",
  },
  {
    id: "qualified-leads",
    name: "Qualified Demand",
    category: "Commercial Asset",
    description: "Inquiries verified against written firmographic and budget criteria.",
    divergenceRisk: "Without strict criteria, 70-85% of submissions fail sales acceptance.",
    metricType: "Sales Accepted",
    color: "#D2FF00",
  },
  {
    id: "pipeline-sales",
    name: "Defensible Revenue",
    category: "Enterprise Revenue",
    description: "Closed-won contracts and cash receipts recognized in the general ledger.",
    divergenceRisk: "Multi-touch sales cycles require mature cohort tracking, not instant platform ROAS.",
    metricType: "Economic Return",
    color: "#D2FF00",
  },
];

export function HeroFunnelVisual() {
  const [activeStage, setActiveStage] = useState<Stage>(stages[3]);

  return (
    <div className="w-full rounded-xl border border-range-border bg-range-obsidian/90 p-5 md:p-7 shadow-2xl backdrop-blur-md">
      {/* Header telemetry status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-range-border pb-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-range-lime animate-pulse" />
          <span className="text-range-ivory font-semibold uppercase tracking-wider">
            Connected Growth System
          </span>
        </div>
        <div className="flex items-center gap-4 text-range-muted">
          <span>Active Architecture: Verified</span>
          <span className="hidden sm:inline">Attribution: First-Party Telemetry</span>
        </div>
      </div>

      {/* Main architectural flow visualization */}
      <div className="py-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 relative">
          {stages.map((stage, idx) => {
            const isSelected = activeStage.id === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage)}
                className={cn(
                  "relative flex flex-col justify-between rounded-lg p-3.5 text-left transition-all duration-200 border",
                  isSelected
                    ? "border-range-lime bg-range-surface shadow-lime-glow/30"
                    : "border-range-border bg-range-charcoal/80 hover:border-range-border-highlight hover:bg-range-surface/60"
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-range-muted">0{idx + 1}</span>
                    <span
                      className={cn(
                        "text-[9px] font-mono uppercase px-1.5 py-0.5 rounded",
                        isSelected ? "bg-range-lime/20 text-range-lime" : "bg-range-surface text-range-muted"
                      )}
                    >
                      {stage.metricType}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-range-ivory leading-tight">
                    {stage.name}
                  </h4>
                </div>

                <div className="mt-4 pt-2 border-t border-range-border/50 flex items-center justify-between text-[11px] text-range-muted">
                  <span>{isSelected ? "Inspecting" : "Select to inspect"}</span>
                  <ArrowRight className={cn("h-3 w-3 transition-transform", isSelected ? "text-range-lime translate-x-0.5" : "text-range-muted-dark")} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Inspector Card */}
      <div className="rounded-lg border border-range-border bg-range-surface p-4.5 text-xs text-range-ivory">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-range-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-range-lime/10 text-range-lime border border-range-lime/20">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-range-lime block">
                {activeStage.category}
              </span>
              <h5 className="font-display text-base font-bold text-range-ivory">
                {activeStage.name}
              </h5>
            </div>
          </div>
          <span className="font-mono text-[11px] text-range-muted">
            Architecture Node Telemetry
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-[11px] font-mono text-range-muted uppercase tracking-wider block mb-1">
              Operational Scope
            </span>
            <p className="text-range-ivory-dim leading-relaxed">
              {activeStage.description}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-mono text-amber-300/80 uppercase tracking-wider block mb-1">
              Common Measurement Distortion
            </span>
            <p className="text-range-ivory-dim leading-relaxed">
              {activeStage.divergenceRisk}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom core philosophical axiom */}
      <div className="mt-4 flex items-center justify-between text-[11px] text-range-muted px-1">
        <span className="font-mono">
          Core Operating Principle:
        </span>
        <span className="text-range-ivory font-medium">
          Understand what is being measured before increasing what is being spent.
        </span>
      </div>
    </div>
  );
}
