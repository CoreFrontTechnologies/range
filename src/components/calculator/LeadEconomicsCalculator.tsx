"use client";

import React, { useState } from "react";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import { Calculator, AlertCircle, Info, ArrowRight, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function LeadEconomicsCalculator() {
  const [adSpend, setAdSpend] = useState<string>("15000");
  const [submissions, setSubmissions] = useState<string>("500");
  const [qualifiedLeads, setQualifiedLeads] = useState<string>("75");
  const [agencyFees, setAgencyFees] = useState<string>("5000");

  const numSpend = Math.max(0, parseFloat(adSpend) || 0);
  const numSubmissions = Math.max(0, parseInt(submissions, 10) || 0);
  const numQualified = Math.max(0, parseInt(qualifiedLeads, 10) || 0);
  const numFees = Math.max(0, parseFloat(agencyFees) || 0);

  // Calculations
  const costPerSubmission = numSubmissions > 0 ? numSpend / numSubmissions : 0;
  const qualifiedLeadRate = numSubmissions > 0 ? Math.min(1, numQualified / numSubmissions) : 0;
  const mediaCostPerQualified = numQualified > 0 ? numSpend / numQualified : 0;
  const fullyLoadedSpend = numSpend + numFees;
  const fullyLoadedCostPerQualified = numQualified > 0 ? fullyLoadedSpend / numQualified : 0;

  const handleReset = () => {
    setAdSpend("15000");
    setSubmissions("500");
    setQualifiedLeads("75");
    setAgencyFees("5000");
  };

  return (
    <div className="rounded-lg border border-range-border bg-range-obsidian/90 p-6 md:p-8 shadow-subtle-card backdrop-blur-sm">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-range-border pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="lime" size="sm">Interactive Modeling Tool</Badge>
            <span className="text-xs text-range-muted font-mono">v1.2</span>
          </div>
          <h3 className="font-display text-xl md:text-2xl font-bold text-range-ivory flex items-center gap-2.5">
            <Calculator className="h-6 w-6 text-range-lime" aria-hidden="true" />
            Lead Economics & Qualification Calculator
          </h3>
          <p className="text-sm text-range-ivory-dim mt-1 max-w-2xl">
            Model the critical divergence between platform-reported form submissions, qualified leads, and fully loaded acquisition economics.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          className="self-start md:self-center"
        >
          Reset Baseline
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Parameters */}
        <div className="lg:col-span-5 space-y-5">
          <h4 className="text-xs font-mono uppercase tracking-wider text-range-muted">
            1. Commercial Inputs
          </h4>

          <div>
            <label htmlFor="ad-spend-input" className="block text-xs font-medium text-range-ivory mb-1.5">
              Direct Advertising Media Spend (USD)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-range-muted font-mono text-sm">$</span>
              <input
                id="ad-spend-input"
                type="number"
                min="0"
                step="500"
                value={adSpend}
                onChange={(e) => setAdSpend(e.target.value)}
                className="w-full rounded border border-range-border bg-range-surface py-2.5 pl-8 pr-4 font-mono text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
                placeholder="15000"
              />
            </div>
            <p className="text-[11px] text-range-muted mt-1">Excludes agency retainers and production fees.</p>
          </div>

          <div>
            <label htmlFor="submissions-input" className="block text-xs font-medium text-range-ivory mb-1.5">
              Total Raw Form Submissions (Leads Reported by Ads)
            </label>
            <input
              id="submissions-input"
              type="number"
              min="1"
              value={submissions}
              onChange={(e) => setSubmissions(e.target.value)}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 font-mono text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="500"
            />
            <p className="text-[11px] text-range-muted mt-1">Total digital form fills recorded across landing pages.</p>
          </div>

          <div>
            <label htmlFor="qualified-input" className="block text-xs font-medium text-range-ivory mb-1.5">
              Verified Qualified Inquiries (Accepted by Sales)
            </label>
            <input
              id="qualified-input"
              type="number"
              min="0"
              max={submissions || undefined}
              value={qualifiedLeads}
              onChange={(e) => setQualifiedLeads(e.target.value)}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 font-mono text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="75"
            />
            <p className="text-[11px] text-range-muted mt-1">Inquiries meeting written firmographic, budget, and authority rules.</p>
          </div>

          <div>
            <label htmlFor="agency-fees-input" className="block text-xs font-medium text-range-ivory mb-1.5">
              Agency & Management Fees (Optional, USD)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-range-muted font-mono text-sm">$</span>
              <input
                id="agency-fees-input"
                type="number"
                min="0"
                step="250"
                value={agencyFees}
                onChange={(e) => setAgencyFees(e.target.value)}
                className="w-full rounded border border-range-border bg-range-surface py-2.5 pl-8 pr-4 font-mono text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
                placeholder="5000"
              />
            </div>
            <p className="text-[11px] text-range-muted mt-1">Management retainers, tech tooling, or creative overhead.</p>
          </div>
        </div>

        {/* Calculated Results */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-range-muted mb-4">
              2. Unit Economics Diagnostics
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Cost Per Submission */}
              <div className="rounded border border-range-border bg-range-surface/70 p-4">
                <span className="text-xs text-range-muted block font-mono">Platform Cost Per Submission</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl lg:text-3xl font-bold text-range-ivory">
                    {formatCurrency(costPerSubmission)}
                  </span>
                  <span className="text-xs text-range-muted font-mono">/ fill</span>
                </div>
                <p className="text-[11px] text-range-muted mt-2">
                  Calculated as: {formatCurrency(numSpend)} ÷ {formatNumber(numSubmissions)}
                </p>
              </div>

              {/* Qualified-Lead Rate */}
              <div className="rounded border border-range-border bg-range-surface/70 p-4">
                <span className="text-xs text-range-muted block font-mono">Sales Acceptance Rate</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className={`font-display text-2xl lg:text-3xl font-bold ${qualifiedLeadRate >= 0.25 ? "text-range-lime" : "text-amber-400"}`}>
                    {formatPercent(qualifiedLeadRate)}
                  </span>
                  <span className="text-xs text-range-muted font-mono">qualified</span>
                </div>
                <p className="text-[11px] text-range-muted mt-2">
                  {formatNumber(numQualified)} accepted out of {formatNumber(numSubmissions)} submissions
                </p>
              </div>

              {/* Media Cost Per Qualified Lead */}
              <div className="rounded border border-range-border bg-range-surface/70 p-4">
                <span className="text-xs text-range-muted block font-mono">Media Cost Per Qualified Lead</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl lg:text-3xl font-bold text-range-ivory">
                    {formatCurrency(mediaCostPerQualified)}
                  </span>
                  <span className="text-xs text-range-muted font-mono">/ qualified</span>
                </div>
                <p className="text-[11px] text-range-muted mt-2">
                  Excludes agency fees. True media cost to produce an accepted opportunity.
                </p>
              </div>

              {/* Fully Loaded Cost Per Qualified Lead */}
              <div className="rounded border border-range-lime/30 bg-range-surface p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-range-lime/20 text-range-lime font-mono text-[9px] px-2 py-0.5 rounded-bl uppercase">
                  Fully Loaded
                </div>
                <span className="text-xs text-range-lime block font-mono">Fully Loaded Cost Per Qualified Lead</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl lg:text-3xl font-bold text-range-lime">
                    {formatCurrency(fullyLoadedCostPerQualified)}
                  </span>
                  <span className="text-xs text-range-muted font-mono">/ qualified</span>
                </div>
                <p className="text-[11px] text-range-ivory-dim mt-2">
                  Includes {formatCurrency(numFees)} in management fees ({formatCurrency(fullyLoadedSpend)} total).
                </p>
              </div>
            </div>
          </div>

          {/* Diagnostic Divergence Alert */}
          <div className="rounded border border-range-border bg-range-surface/40 p-4 text-xs text-range-ivory-dim space-y-2">
            <div className="flex items-center gap-2 font-medium text-range-ivory">
              <Info className="h-4 w-4 text-range-lime shrink-0" />
              <span>Economic Divergence Summary</span>
            </div>
            <p className="leading-relaxed">
              While the advertising platform displays a cost per lead of{" "}
              <strong className="text-range-ivory">{formatCurrency(costPerSubmission)}</strong>, your business is actually spending{" "}
              <strong className="text-range-lime">{formatCurrency(fullyLoadedCostPerQualified)}</strong> in fully loaded capital for every inquiry your sales team can viably pursue.
              {costPerSubmission > 0 && fullyLoadedCostPerQualified > costPerSubmission && (
                <span> That is a <strong>{(fullyLoadedCostPerQualified / costPerSubmission).toFixed(1)}x multiple</strong> between reported metrics and commercial reality.</span>
              )}
            </p>
          </div>

          {/* Limitations and Disclaimers */}
          <div className="flex items-start gap-2.5 text-[11px] text-range-muted border-t border-range-border pt-4">
            <AlertCircle className="h-4 w-4 text-range-muted shrink-0 mt-0.5" />
            <p className="leading-normal">
              <strong>Calculation Limitations:</strong> This model computes costs per inquiry milestone. It does not calculate closed revenue, sales close rates, customer lifetime value, or Return on Ad Spend (ROAS). Closed revenue requires verified sales cycle maturation and accounting cash receipts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
