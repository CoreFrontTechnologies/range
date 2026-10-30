import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Scale,
  Compass,
  Building,
  Target,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Range | Performance Marketing & Revenue-Growth Diagnosis",
  description:
    "Range is a performance marketing and revenue-growth diagnosis practice focused on disciplined measurement, lead qualification, and defensible economics.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="terracotta" size="md">
          Corporate Identity & Philosophy
        </Badge>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1C1917] tracking-tight leading-[1.15]">
          Performance Marketing Built Around <span className="text-[#B35022]">Decisions You Can Defend</span>.
        </h1>
        <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
          Range was established to eliminate the systemic distortion between digital advertising expenditure and genuine enterprise revenue.
        </p>
      </div>

      {/* Central Philosophy Banner */}
      <div className="rounded-2xl border border-[#B35022]/20 bg-white p-8 lg:p-12 space-y-4 shadow-sm">
        <span className="font-mono text-xs uppercase tracking-widest text-[#B35022] font-semibold block">
          Operating Axiom
        </span>
        <blockquote className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] leading-snug">
          &ldquo;Understand what is being measured before increasing what is being spent.&rdquo;
        </blockquote>
        <p className="text-sm sm:text-base text-[#57534E] max-w-3xl leading-relaxed pt-2">
          When businesses scale advertising spend without verified definitions of qualified demand, they subsidize platform volume rather than corporate profitability. Range approaches customer acquisition as an interconnected system of paid media architecture, conversion design, server-side attribution, and sales qualification.
        </p>
      </div>

      {/* Six Pillars of Commercial Discipline */}
      <div className="space-y-8">
        <div>
          <Badge variant="neutral" size="sm" className="mb-2">
            Pillars of Practice
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            The Standards We Prioritize
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Commercial Clarity",
              description:
                "Separating direct media auction costs from agency retainers, software licenses, and internal sales development expenses so unit economics remain indisputable.",
            },
            {
              title: "Objective Lead Qualification",
              description:
                "Establishing co-signed, written qualification criteria before campaigns launch to ensure sales teams only receive viable commercial inquiries.",
            },
            {
              title: "First-Party Attribution",
              description:
                "Deploying server-side telemetry that isolates genuine customer acquisition from vendor algorithmic self-attribution and view-through inflation.",
            },
            {
              title: "Evidence-Based Experimentation",
              description:
                "Testing single isolated variables under controlled sample sizes, reading outcomes narrowly rather than prematurely extrapolating unverified scale.",
            },
            {
              title: "Transparent Reporting",
              description:
                "Presenting raw inquiry counts, sales acceptance rates, and allowable CAC thresholds with complete intellectual honesty and zero vanity metrics.",
            },
            {
              title: "Marketing & Sales Alignment",
              description:
                "Enforcing shared service level agreements (SLAs) with standardized CRM stages so marketing dollars translate directly into accepted sales pipeline.",
            },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E5DDD0] bg-white p-6 space-y-3 shadow-sm hover:border-[#B35022]/40 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#B35022] font-semibold">0{idx + 1}.</span>
                <h3 className="font-serif text-base font-bold text-[#1C1917]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Strictly Prohibited & Brand Boundaries */}
      <div className="rounded-2xl border border-[#E5DDD0] bg-white p-8 lg:p-12 space-y-6 shadow-sm">
        <div className="flex items-center gap-2 text-[#B35022]">
          <AlertTriangle className="h-5 w-5" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
            Scope Standards & Integrity Boundaries
          </h2>
        </div>
        <p className="text-sm text-[#57534E] leading-relaxed max-w-3xl">
          To maintain strict analytical rigor and professional credibility, Range maintains absolute clarity regarding what we do and what we explicitly do not provide:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#57534E]">
          <div className="space-y-3 p-5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2]">
            <span className="font-mono text-[#B35022] uppercase font-semibold text-xs block">
              What Range Provides:
            </span>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>Paid search and paid social media account architecture</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>Demand generation and offer qualification structuring</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>Conversion rate optimization & high-intent funnel architecture</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>First-party telemetry, CAPI, and server-side tracking pipelines</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>CRM integration, sales acceptance protocols, and pipeline SLAs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span>Unit economics diagnosis and single-variable growth experiments</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 p-5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2]">
            <span className="font-mono text-stone-600 uppercase font-semibold text-xs block">
              What Range Explicitly Does Not Provide:
            </span>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Organic social media management or community engagement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Influencer sponsorships or creator collaboration programs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Speculative on-chain analytics or crypto token marketing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Organic search engine optimization (SEO) retainer programs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Answer-engine citation optimization or AI chatbot seeding</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-stone-400 font-mono text-xs shrink-0 mt-0.5">✕</span>
                <span>Guaranteed auction rankings, CPL quotas, or speculative ROAS promises</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Operator Information */}
      <div className="rounded-xl border border-[#E5DDD0] bg-white p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Building className="h-5 w-5 text-[#B35022]" />
          <h2 className="font-serif text-lg font-bold text-[#1C1917]">
            Corporate Governance & Legal Operator
          </h2>
        </div>
        <p className="text-sm text-[#57534E] leading-relaxed max-w-2xl">
          Range is a commercial operating brand of <strong className="text-[#1C1917]">Nxtfluencez LLC</strong>, a limited liability company duly registered in the State of Delaware, United States.
        </p>
        <div className="text-xs font-mono text-[#78716C] space-y-1 pt-2">
          <p>Registered Agent & Corporate Office:</p>
          <p className="text-[#1C1917] font-medium">8 The Green, STE A, Dover, DE 19901, United States</p>
          <p className="text-[11px] text-[#A8A29E] italic pt-1">
            *Please note: This address serves exclusively as the registered corporate agent address and does not accommodate walk-in visitors or unscheduled consultations.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl border border-[#B35022]/20 bg-[#161514] text-[#FAF7F2] p-8 sm:p-12 text-center space-y-4 shadow-sm">
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
          Ready to Bring Commercial Discipline to Your Acquisition System?
        </h3>
        <p className="text-sm text-stone-400 max-w-xl mx-auto">
          Contact Range to discuss your advertising structure, lead qualification process, and unit economics.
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
