import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { industriesData } from "@/data/industries";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, AlertCircle, Compass, Layers, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries & Suitable Commercial Applications",
  description:
    "Explore how Range's performance marketing and qualification methodology applies across B2B services, sales-assisted software, ecommerce, and professional education.",
};

export default function IndustriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="lime" size="md">
          Commercial Alignment
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          Intended Industries & <span className="text-range-lime">Use Cases</span>.
        </h1>
        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          The principles of measurement discipline, server-side attribution, and sales qualification apply wherever capital is deployed to acquire high-consideration commercial relationships.
        </p>

        {/* Mandatory Regulatory & Credibility Disclaimer */}
        <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-500/5 text-xs text-amber-200/90 flex items-start gap-3 mt-4">
          <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Transparency Notice:</strong> The sectors detailed below represent intended applications of Range's service offering where unit economics and qualification frameworks are structurally suited. They do not constitute claims of completed client projects or past engagements in these specific verticals.
          </p>
        </div>
      </div>

      {/* Industries Grid */}
      <div className="space-y-16">
        {industriesData.map((ind, idx) => (
          <div
            key={ind.slug}
            id={ind.slug}
            className="rounded-2xl border border-range-border bg-range-obsidian p-8 lg:p-12 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-range-border pb-6">
              <div>
                <span className="font-mono text-xs text-range-lime uppercase tracking-wider block mb-1">
                  Sector Application 0{idx + 1}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
                  {ind.name}
                </h2>
                <p className="text-sm font-mono text-range-muted mt-1">
                  {ind.subtitle}
                </p>
              </div>
              <Badge variant="neutral" size="sm">
                {ind.badge}
              </Badge>
            </div>

            {/* Core Structural Problem */}
            <div className="rounded-xl border border-range-border bg-range-surface p-6 space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-amber-300 font-bold block">
                The Primary Sector Friction:
              </span>
              <p className="text-sm sm:text-base text-range-ivory-dim leading-relaxed">
                {ind.coreChallenge}
              </p>
            </div>

            {/* Analytical Approach & Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Analytical Approach */}
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-range-lime font-bold flex items-center gap-2">
                  <Compass className="h-4 w-4" />
                  Range Diagnostic Approach
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-range-ivory-dim">
                  {ind.analyticalApproach.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-range-lime shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conventional View vs Range Approach */}
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-range-muted font-bold flex items-center gap-2">
                  <Layers className="h-4 w-4" />
                  Methodological Distinction
                </h3>
                <div className="space-y-3">
                  {ind.keyDistinctions.map((dist, i) => (
                    <div key={i} className="p-3.5 rounded border border-range-border bg-range-surface text-xs space-y-1.5">
                      <div className="flex items-center gap-1.5 text-amber-300/80 font-mono">
                        <span className="text-[10px] uppercase font-bold">Standard Agency:</span>
                        <span>{dist.conventionalView}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-range-lime font-mono">
                        <span className="text-[10px] uppercase font-bold">Range Standard:</span>
                        <span className="font-medium text-range-ivory">{dist.rangeApproach}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical Application Example */}
            <div className="pt-4 border-t border-range-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
              <div className="text-range-ivory-dim">
                <span className="text-range-muted uppercase text-[10px] block">Hypothetical Deployment:</span>
                {ind.exampleApplication}
              </div>
              <Button href="/contact" variant="outline" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                Discuss This Use Case
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Conversion Banner */}
      <div className="rounded-xl border border-range-lime/30 bg-range-obsidian p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
          Operating in One of These Sectors?
        </h3>
        <p className="text-sm text-range-ivory-dim max-w-xl mx-auto">
          Contact Range to review your unit-economics model, customer qualification criteria, and media attribution setup.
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
