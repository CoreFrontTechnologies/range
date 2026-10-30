"use client";

import React, { useState } from "react";
import { methodologySteps, MethodologyStep } from "@/data/methodology";
import { Check, ArrowRight, ShieldAlert, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export function MethodologyDiagram() {
  const [selectedStep, setSelectedStep] = useState<MethodologyStep>(methodologySteps[0]);

  return (
    <div className="w-full rounded-2xl border border-[#E5DDD0] bg-white p-6 sm:p-8 lg:p-10 shadow-subtle-card">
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
                "flex flex-col items-start p-4 rounded-xl border text-left transition-all duration-200",
                isSelected
                  ? "border-[#B35022] bg-[#FAF7F2] shadow-xs"
                  : "border-[#E5DDD0] bg-white hover:border-[#D6CABB] hover:bg-[#FAF7F2]/50"
              )}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className="font-mono text-xs text-[#78716C] font-semibold">
                  {step.step}
                </span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#B35022]" />
                )}
              </div>
              <span className="font-serif text-base sm:text-lg font-bold text-[#1C1917] leading-tight">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step inspection detail */}
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DDD0] pb-5 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge variant="lime" size="sm">{selectedStep.step}</Badge>
              <span className="font-mono text-xs text-[#78716C]">System Principle</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {selectedStep.title}
            </h3>
            <p className="text-sm font-serif italic text-[#B35022] mt-1">
              "{selectedStep.coreRule}"
            </p>
          </div>
          <div className="rounded-lg border border-[#E0D8CB] bg-white px-4 py-2.5 text-xs font-mono text-[#1C1917] shrink-0 shadow-xs">
            <span className="text-[#78716C] block text-[10px] uppercase font-bold">Primary Deliverable:</span>
            {selectedStep.deliverableArtifact}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Detailed Execution */}
          <div className="rounded-lg bg-white p-5 border border-[#E5DDD0]">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#B35022] font-bold mb-3 flex items-center gap-2">
              <FileCode2 className="h-4 w-4" />
              Operational Protocol
            </h4>
            <ul className="space-y-2.5">
              {selectedStep.detailedExecution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#44403C]">
                  <Check className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Failure Modes Avoided */}
          <div className="rounded-lg bg-white p-5 border border-[#E5DDD0]">
            <h4 className="font-mono text-xs uppercase tracking-wider text-amber-800 font-bold mb-3 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-700" />
              Failure Modes Prevented
            </h4>
            <ul className="space-y-2.5">
              {selectedStep.failureModesAvoided.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#44403C]">
                  <span className="text-amber-700 font-mono text-xs shrink-0 mt-0.5 font-bold">✕</span>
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
