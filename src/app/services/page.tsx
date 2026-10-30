import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { servicesData } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, Shield, Layers, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Core Practice Areas & Services",
  description:
    "Explore Range's six principal service disciplines: Paid search and social architecture, demand generation, landing pages, attribution, pipeline qualification, and growth experiments.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="lime" size="md">
          Practice Disciplines
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          Services Structured Around <span className="text-range-lime">Commercial Intent</span> and Qualification.
        </h1>
        <p className="text-lg text-range-ivory-dim leading-relaxed">
          Range approaches performance marketing not as an ad-buying exercise, but as a connected operational system spanning media channels, conversion landing pages, attribution telemetry, and sales handoffs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="space-y-12">
        {servicesData.map((service, index) => (
          <div
            key={service.slug}
            id={service.slug}
            className="rounded-2xl border border-range-border bg-range-obsidian p-8 lg:p-12 hover:border-range-lime/40 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-range-lime">
                    {service.number}
                  </span>
                  <Badge variant="neutral" size="sm">
                    {service.shortTitle}
                  </Badge>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory leading-tight">
                  {service.title}
                </h2>

                <p className="text-sm font-mono text-range-lime">
                  "{service.tagline}"
                </p>

                <p className="text-sm sm:text-base text-range-ivory-dim leading-relaxed">
                  {service.summary}
                </p>

                <div className="pt-2">
                  <Button
                    href={`/services/${service.slug}`}
                    variant="primary"
                    size="sm"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Examine Full Service Scope
                  </Button>
                </div>
              </div>

              {/* Right Column: Problem, Work & Evaluation (7 cols) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-range-surface p-6 rounded-xl border border-range-border">
                {/* Addressed Friction Points */}
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-range-muted block">
                    Friction Points Addressed
                  </span>
                  <ul className="space-y-2 text-xs text-range-ivory-dim">
                    {service.addresses.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-range-lime font-mono">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Deliverables */}
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-range-muted block">
                    Key Deliverables
                  </span>
                  <ul className="space-y-2 text-xs text-range-ivory-dim">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-range-lime shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Commercial Relevance */}
                <div className="sm:col-span-2 pt-4 border-t border-range-border/60">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-range-lime block mb-1">
                    Commercial Relevance:
                  </span>
                  <p className="text-xs text-range-ivory-dim italic leading-relaxed">
                    {service.businessRelevance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Boundary & Scope Disclaimers */}
      <div className="rounded-xl border border-range-border bg-range-surface p-8 text-xs text-range-ivory-dim space-y-4">
        <div className="flex items-center gap-2 text-range-ivory font-bold text-sm">
          <Shield className="h-4 w-4 text-range-lime" />
          <span>Operational Boundaries & Scope Standards</span>
        </div>
        <p className="leading-relaxed">
          Range does not provide organic social media posting, influencer/creator endorsements, speculative on-chain analytics, search engine optimization (SEO) retainers, or generic lifestyle brand campaigns. We do not promise fixed auction positions, guaranteed cost-per-acquisition rates, or speculative ROAS figures. All services are governed by strict written deliverables and verified commercial telemetry.
        </p>
      </div>

      {/* CTA */}
      <div className="rounded-xl border border-range-lime/30 bg-range-obsidian p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
          Need an Objective Diagnosis of Your Marketing Economics?
        </h3>
        <p className="text-sm text-range-ivory-dim max-w-xl mx-auto">
          Share your current media channels, monthly expenditure, and sales qualification rules for a candid assessment.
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
