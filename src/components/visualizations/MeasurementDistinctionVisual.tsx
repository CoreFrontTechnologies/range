import React from "react";
import { ArrowDown, DollarSign, FileText, CheckCircle, Award, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function MeasurementDistinctionVisual() {
  const distinctions = [
    {
      step: "01",
      icon: DollarSign,
      title: "Ad Spend & Platform Conversions",
      recordedIn: "Google Ads / Meta Ads Manager",
      whatItActuallyIs: "Cost of media impressions and algorithmically claimed click events.",
      commonPitfall: "Attribution models take full credit for conversions that organic or existing brand awareness would have achieved.",
      rangeAction: "Exclude view-through windows and verify first-party server-side click integrity.",
      statusColor: "border-range-border",
    },
    {
      step: "02",
      icon: FileText,
      title: "Form Submissions",
      recordedIn: "Landing Page Analytics / Web Forms",
      whatItActuallyIs: "Users who completed fields on a digital form (includes students, bots, low-intent researchers).",
      commonPitfall: "Celebrating high submission numbers without verifying if any are legitimate buyers.",
      rangeAction: "Embed strategic qualification fields to filter out non-target traffic immediately.",
      statusColor: "border-range-border",
    },
    {
      step: "03",
      icon: CheckCircle,
      title: "Qualified Leads (SALs)",
      recordedIn: "CRM (HubSpot / Salesforce)",
      whatItActuallyIs: "Inquiries verified against written firmographic, budget, and authority rules signed off by sales.",
      commonPitfall: "Assuming every form submission can be converted into an opportunity by sales reps.",
      rangeAction: "Calculate media cost per qualified lead as the primary diagnostic metric.",
      statusColor: "border-range-lime/50 bg-range-lime-subtle",
    },
    {
      step: "04",
      icon: Award,
      title: "Closed Sales & Revenue",
      recordedIn: "ERP / Bank Accounting Ledgers",
      whatItActuallyIs: "Actual contracts executed and cash deposits cleared through bank accounts.",
      commonPitfall: "Attempting to measure ROAS in multi-month B2B sales cycles within a 7-day attribution window.",
      rangeAction: "Track multi-month cohort maturation and calculate true contribution margin after all costs.",
      statusColor: "border-range-lime bg-range-lime-subtle",
    },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="rounded-xl border border-range-border bg-range-surface p-6 md:p-8">
        <div className="max-w-3xl mb-8">
          <Badge variant="lime" size="sm" className="mb-3">
            Analytical Foundation
          </Badge>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-range-ivory">
            Spend, Forms, and Sales Are Three Different Counts
          </h3>
          <p className="mt-2 text-range-ivory-dim text-sm md:text-base leading-relaxed">
            The fundamental flaw in modern digital marketing is conflating a digital form event with commercial enterprise value. Here is how Range untangles these disparate layers into an accountable chain of custody.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {distinctions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`flex flex-col justify-between rounded-lg border p-5 bg-range-obsidian transition-all duration-200 hover:border-range-lime/40 ${item.statusColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-range-muted">Stage {item.step}</span>
                    <div className="h-8 w-8 rounded flex items-center justify-center bg-range-surface text-range-lime border border-range-border">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h4 className="font-display text-base font-bold text-range-ivory mb-1">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-range-muted block mb-3">
                    Tracked In: {item.recordedIn}
                  </span>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-range-muted uppercase text-[10px] font-mono tracking-wider block mb-0.5">
                        Reality:
                      </span>
                      <p className="text-range-ivory-dim leading-snug">
                        {item.whatItActuallyIs}
                      </p>
                    </div>

                    <div>
                      <span className="text-amber-300/80 uppercase text-[10px] font-mono tracking-wider block mb-0.5">
                        Measurement Distortion:
                      </span>
                      <p className="text-range-ivory-dim leading-snug">
                        {item.commonPitfall}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-range-border/60">
                  <span className="text-range-lime uppercase text-[10px] font-mono tracking-wider block mb-1">
                    Range Discipline:
                  </span>
                  <p className="text-xs text-range-ivory font-medium leading-snug">
                    {item.rangeAction}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
