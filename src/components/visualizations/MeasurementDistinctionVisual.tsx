import React from "react";
import { ArrowDown, DollarSign, FileText, CheckCircle, Award } from "lucide-react";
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
      highlight: false,
    },
    {
      step: "02",
      icon: FileText,
      title: "Form Submissions",
      recordedIn: "Landing Page Analytics / Web Forms",
      whatItActuallyIs: "Users who completed fields on a digital form (includes students, bots, low-intent researchers).",
      commonPitfall: "Celebrating high submission numbers without verifying if any are legitimate buyers.",
      rangeAction: "Embed strategic qualification fields to filter out non-target traffic immediately.",
      highlight: false,
    },
    {
      step: "03",
      icon: CheckCircle,
      title: "Qualified Leads (SALs)",
      recordedIn: "CRM (HubSpot / Salesforce)",
      whatItActuallyIs: "Inquiries verified against written firmographic, budget, and authority rules signed off by sales.",
      commonPitfall: "Assuming every form submission can be converted into an opportunity by sales reps.",
      rangeAction: "Calculate media cost per qualified lead as the primary diagnostic metric.",
      highlight: true,
    },
    {
      step: "04",
      icon: Award,
      title: "Closed Sales & Revenue",
      recordedIn: "ERP / Bank Accounting Ledgers",
      whatItActuallyIs: "Actual contracts executed and cash deposits cleared through bank accounts.",
      commonPitfall: "Attempting to measure ROAS in multi-month B2B sales cycles within a 7-day attribution window.",
      rangeAction: "Track multi-month cohort maturation and calculate true contribution margin after all costs.",
      highlight: true,
    },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 sm:p-8 lg:p-10 shadow-subtle-card">
        <div className="max-w-3xl mb-8">
          <Badge variant="lime" size="sm" className="mb-3">
            Analytical Foundation
          </Badge>
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] tracking-tight">
            Spend, Forms, and Sales Are Three Different Counts
          </h3>
          <p className="mt-3 text-[#57534E] text-sm sm:text-base leading-relaxed">
            The fundamental flaw in modern digital marketing is conflating a digital form event with commercial enterprise value. Here is how Range untangles these disparate layers into an accountable chain of custody.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {distinctions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`flex flex-col justify-between rounded-xl border p-5 sm:p-6 transition-all duration-200 ${
                  item.highlight
                    ? "border-[#B35022]/40 bg-[#FAF7F2] shadow-xs"
                    : "border-[#E5DDD0] bg-white hover:border-[#D6CABB]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-[#78716C]">
                      Stage {item.step}
                    </span>
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center border ${
                        item.highlight
                          ? "bg-[#B35022]/10 text-[#B35022] border-[#B35022]/30"
                          : "bg-[#F5EFE6] text-[#57534E] border-[#E0D8CB]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-[#1C1917] mb-1">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] block mb-3">
                    Tracked In: {item.recordedIn}
                  </span>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[#78716C] uppercase text-[10px] font-mono tracking-wider block mb-0.5 font-bold">
                        Reality:
                      </span>
                      <p className="text-[#44403C] leading-snug">
                        {item.whatItActuallyIs}
                      </p>
                    </div>

                    <div>
                      <span className="text-amber-800 uppercase text-[10px] font-mono tracking-wider block mb-0.5 font-bold">
                        Measurement Distortion:
                      </span>
                      <p className="text-[#57534E] leading-snug">
                        {item.commonPitfall}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E5DDD0]">
                  <span className="text-[#B35022] uppercase text-[10px] font-mono tracking-wider block mb-1 font-bold">
                    Range Discipline:
                  </span>
                  <p className="text-xs text-[#1C1917] font-medium leading-snug">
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
