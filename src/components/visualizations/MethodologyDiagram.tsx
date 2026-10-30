"use client";

import React, { useState } from "react";
import { methodologySteps, MethodologyStep } from "@/data/methodology";
import { Check, ArrowRight, ShieldAlert, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export function MethodologyDiagram() {
  const [selectedStep, setSelectedStep] = useState<MethodologyStep>(methodologySteps[0]);

  return (
    <div className="w-full rounded-xl border border-range-border bg-range-obsidian p-6 md:p-8">
      {/* Step selector tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {methodologySteps.map((step) => {
          const isSelected = selectedStep.number === step.number;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setSelectedStep(step)}
              className={cn(
                "flex flex-col items-start p-4 rounded-lg border text-left transition-all duration-200",
                isSelected
                  ? "border-range-lime bg-range-surface shadow-lime-glow/20"
                  : "border-range-border bg-range-charcoal/60 hover:border-range-border-highlight hover:bg-range-surface/40"
              )}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className="font-mono text-xs text-range-muted">
                  {step.step}
                </span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-range-lime" />
                )}
              </div>
              <span className="font-display text-sm md:text-base font-bold text-range-ivory leading-tight">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step inspection detail */}
      <div className="rounded-lg border border-range-border bg-range-surface p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-range-border pb-5 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge variant="lime" size="sm">{selectedStep.step}</Badge>
              <span className="font-mono text-xs text-range-muted">System Principle</span>
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-range-ivory">
              {selectedStep.title}
            </h3>
            <p className="text-sm text-range-lime font-mono mt-1">
              "{selectedStep.coreRule}"
            </p>
          </div>
          <div className="rounded border border-range-border bg-range-obsidian px-3.5 py-2 text-xs font-mono text-range-ivory shrink-0">
            <span className="text-range-muted block text-[10px] uppercase">Primary Deliverable:</span>
            {selectedStep.deliverableArtifact}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Detailed Execution */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-range-muted mb-3 flex items-center gap-2">
              <FileCode2 className="h-3.5 w-3.5 text-range-lime" />
              Operational Protocol
            </h4>
            <ul className="space-y-2.5">
              {selectedStep.detailedExecution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-range-ivory-dim">
                  <Check className="h-4 w-4 text-range-lime shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Failure Modes Avoided */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300/80 mb-3 flex items-center gap-2">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-300" />
              Failure Modes Prevented
            </h4>
            <ul className="space-y-2.5">
              {selectedStep.failureModesAvoided.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-range-ivory-dim">
                  <span className="text-amber-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
