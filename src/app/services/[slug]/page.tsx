import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { servicesData, ServiceDetail } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertOctagon,
  FileText,
  Scale,
  Users,
  Compass,
  Layers,
  HelpCircle,
} from "lucide-react";

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | Practice Discipline`,
    description: service.summary,
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  // Find next service in sequence for easy navigation
  const currentIndex = servicesData.findIndex((s) => s.slug === service.slug);
  const nextService = servicesData[(currentIndex + 1) % servicesData.length];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16 bg-[#FAF7F2]">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-mono text-[#78716C]">
        <Link href="/services" className="hover:text-[#B35022] transition-colors inline-flex items-center gap-1 font-semibold">
          <ArrowLeft className="h-3 w-3" />
          <span>All Services</span>
        </Link>
        <span>/</span>
        <span className="text-[#1C1917] font-semibold">{service.shortTitle}</span>
      </div>

      {/* Hero Header */}
      <div className="max-w-4xl space-y-4 border-b border-[#E5DDD0] pb-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-[#B35022]">
            Practice Area {service.number}
          </span>
          <Badge variant="lime" size="sm">
            Operational Scope
          </Badge>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight leading-tight">
          {service.title}
        </h1>

        <p className="text-base sm:text-lg font-serif italic text-[#B35022]">
          "{service.tagline}"
        </p>

        <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
          {service.summary}
        </p>
      </div>

      {/* Core Grid: Business Problem & Who Needs It */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: The Underlying Business Problem (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
            <span className="font-mono text-xs uppercase tracking-wider text-amber-800 font-bold block">
              The Underlying Commercial Breakdown
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
              Why Traditional Execution Breaks Down
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {service.businessProblem}
            </p>
          </div>

          {/* Specific Friction Points Addressed */}
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
            <span className="font-mono text-xs uppercase tracking-wider text-[#78716C] font-bold block">
              Specific Structural Friction Addressed
            </span>
            <ul className="space-y-3 text-sm text-[#44403C]">
              {service.addresses.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#B35022] font-mono text-xs shrink-0 mt-1 font-bold">•</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Who Needs It & Commercial Relevance (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Who Needs It */}
          <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B35022] font-bold block">
              Organizational Fit
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1C1917]">
              Who Requires This Intervention
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#57534E]">
              {service.whoNeedsIt.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Users className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Relevance */}
          <div className="rounded-3xl border border-[#B35022]/30 bg-[#FAF7F2] p-7 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#B35022] font-bold block">
              Commercial Objective
            </span>
            <p className="text-sm text-[#1C1917] font-serif italic leading-relaxed">
              "{service.businessRelevance}"
            </p>
          </div>
        </div>
      </div>

      {/* Scope: What the Work Involves & Methodology Approach */}
      <div className="rounded-3xl border border-[#E5DDD0] bg-white p-8 lg:p-12 space-y-10 shadow-subtle-card">
        <div className="max-w-3xl">
          <Badge variant="lime" size="sm" className="mb-2">
            Execution Protocol
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
            Scope of Diagnostic & Architectural Work
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2">
            Our interventions are grounded in repeatable operational protocols rather than ad-hoc agency guesswork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Work Involves */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#B35022] font-bold flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Direct Architectural Work
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#44403C]">
              {service.workInvolves.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#B35022] font-mono text-xs mt-0.5 font-bold">✓</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Methodological Approach */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#78716C] font-bold flex items-center gap-2">
              <Compass className="h-4 w-4" />
              Methodological Approach
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#57534E]">
              {service.methodologyApproach.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#78716C] font-mono text-xs mt-0.5 font-semibold">0{idx + 1}.</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Deliverables vs Out of Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Deliverables */}
        <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
          <div className="flex items-center gap-2 text-[#B35022]">
            <FileText className="h-5 w-5" />
            <h3 className="font-serif text-xl font-bold text-[#1C1917]">
              Formal Deliverables
            </h3>
          </div>
          <p className="text-xs text-[#78716C]">
            Definitive operational artifacts provided at project completion:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#44403C]">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Strictly Out of Scope */}
        <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
          <div className="flex items-center gap-2 text-amber-800">
            <AlertOctagon className="h-5 w-5 text-amber-700" />
            <h3 className="font-serif text-xl font-bold text-[#1C1917]">
              Strictly Outside Scope
            </h3>
          </div>
          <p className="text-xs text-[#78716C]">
            Explicit service boundaries to protect operational rigor:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#57534E]">
            {service.outOfScope.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-700 font-mono text-xs shrink-0 mt-0.5 font-bold">✕</span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Evaluation Criteria */}
      <div className="rounded-3xl border border-[#E5DDD0] bg-white p-7 sm:p-8 space-y-4 shadow-subtle-card">
        <div className="flex items-center gap-2 text-[#B35022]">
          <Scale className="h-5 w-5" />
          <h3 className="font-serif text-xl font-bold text-[#1C1917]">
            How Progress Is Evaluated
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {service.evaluationCriteria.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] text-xs text-[#44403C]">
              <span className="font-mono text-[#B35022] text-[10px] block mb-1 font-bold">Index 0{idx + 1}</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Relevant Service FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#B35022]" />
            <h3 className="font-serif text-2xl font-bold text-[#1C1917]">
              Practice-Specific Questions
            </h3>
          </div>
          <Accordion
            items={service.faqs.map((faq, i) => ({
              id: `service-faq-${i}`,
              title: faq.question,
              content: faq.answer,
            }))}
          />
        </div>
      )}

      {/* Contextual CTA & Next Practice Link */}
      <div className="pt-8 border-t border-[#E5DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#78716C] block font-semibold">Next Discipline</span>
          <Link
            href={`/services/${nextService.slug}`}
            className="font-serif text-xl font-bold text-[#1C1917] hover:text-[#B35022] inline-flex items-center gap-2 transition-colors mt-0.5"
          >
            <span>{nextService.title}</span>
            <ArrowRight className="h-4 w-4 text-[#B35022]" />
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button href="/contact" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Discuss This Discipline
          </Button>
        </div>
      </div>
    </div>
  );
}
