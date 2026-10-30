import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { methodologySteps } from "@/data/methodology";
import { MethodologyDiagram } from "@/components/visualizations/MethodologyDiagram";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, ShieldAlert, FileText, Compass, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Methodology & Approach",
  description:
    "Range operates through a structured four-step methodology: Write the definitions, trace the path, test one layer, and read it narrowly.",
};

export default function ApproachPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="lime" size="md">
          Systemic Framework
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          How We Work: Four Disciplines of <span className="text-range-lime">Defensible Growth</span>.
        </h1>
        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          Marketing performance breaks down when assumptions replace definitions, attribution relies on vendor algorithms, and tests alter multiple variables simultaneously. Range enforces an evidence-based diagnostic methodology.
        </p>
      </div>

      {/* Interactive Methodology Explorer */}
      <MethodologyDiagram />

      {/* Step by Step Deep Dive */}
      <div className="space-y-16 pt-8">
        <div className="border-b border-range-border pb-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
            Detailed Breakdown of the Four Principles
          </h2>
          <p className="text-sm text-range-muted mt-1 font-mono">
            How each discipline is operationalized in active client environments.
          </p>
        </div>

        {methodologySteps.map((step, idx) => (
          <div
            key={step.number}
            className="rounded-2xl border border-range-border bg-range-obsidian p-8 lg:p-12 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-range-border pb-6">
              <div>
                <span className="font-mono text-xs text-range-lime font-bold uppercase tracking-wider block mb-1">
                  Principle {step.number}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
                  {step.title}
                </h3>
              </div>
              <div className="rounded border border-range-border bg-range-surface px-4 py-2 text-xs font-mono text-range-ivory">
                <span className="text-range-muted block text-[10px] uppercase">Core Standard</span>
                "{step.coreRule}"
              </div>
            </div>

            <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed max-w-4xl">
              {step.summary}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
              {/* Detailed Execution */}
              <div className="rounded-xl border border-range-border bg-range-surface p-6 space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-range-lime font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Operational Execution
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-range-ivory-dim">
                  {step.detailedExecution.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-range-lime font-mono">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Failure Modes Prevented */}
              <div className="rounded-xl border border-range-border bg-range-surface p-6 space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300 font-bold flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" />
                  Failure Modes Prevented
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-range-ivory-dim">
                  {step.failureModesAvoided.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs font-mono text-range-muted">
              <span>Primary Documentation Deliverable:</span>
              <span className="text-range-ivory font-bold">{step.deliverableArtifact}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Link to Illustrative Case Study */}
      <div className="rounded-2xl border border-range-lime/30 bg-range-obsidian p-8 sm:p-12 text-center space-y-4">
        <Badge variant="lime" size="sm">
          Empirical Application
        </Badge>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
          See How This Methodology Applies to a Real-World Scenario
        </h3>
        <p className="text-sm text-range-ivory-dim max-w-xl mx-auto">
          Review our six-week illustrative lead-generation pilot to examine how these four steps shape data interpretation and unit economics.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
          <Button href="/work" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Examine Illustrative Pilot
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Discuss Your Architecture
          </Button>
        </div>
      </div>
    </div>
  );
}
