import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { insightsData } from "@/data/insights";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";

interface InsightPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return insightsData.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: InsightPageProps): Metadata {
  const article = insightsData.find((a) => a.slug === params.slug);
  if (!article) return { title: "Insight Not Found" };

  return {
    title: `${article.title} | Range Insights`,
    description: article.summary,
  };
}

export default function InsightArticlePage({ params }: InsightPageProps) {
  const article = insightsData.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  // Find the other article for recommendation
  const otherArticles = insightsData.filter((a) => a.slug !== article.slug);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
      {/* Back Link */}
      <div>
        <Link
          href="/insights"
          className="text-xs font-mono text-[#78716C] hover:text-[#B35022] transition-colors inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Insights</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-5 border-b border-[#E5DDD0] pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#78716C]">
          <Badge variant="terracotta" size="sm">
            {article.category}
          </Badge>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#A8A29E]" />
              {article.readingTimeMinutes} min read
            </span>
            <span>Published: {article.publishedDate}</span>
          </div>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight leading-[1.15]">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-[#B35022] font-serif italic leading-relaxed">
          &ldquo;{article.subtitle}&rdquo;
        </p>
      </header>

      {/* Key Takeaways Box */}
      <div className="rounded-xl border border-[#B35022]/20 bg-white p-6 sm:p-8 space-y-4 shadow-sm">
        <span className="font-mono text-xs uppercase tracking-wider text-[#B35022] font-semibold block">
          Executive Summary & Thesis
        </span>
        <ul className="space-y-2.5 text-xs sm:text-sm text-[#57534E]">
          {article.keyTakeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#B35022] shrink-0 mt-0.5" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Body Sections */}
      <div className="space-y-12 pt-4">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] pt-4 border-t border-[#E5DDD0]">
              {section.heading}
            </h2>

            {section.subheading && (
              <h3 className="font-serif text-lg font-medium text-[#B35022]">
                {section.subheading}
              </h3>
            )}

            <div className="space-y-4 text-base text-[#57534E] leading-relaxed">
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {section.callout && (
              <div className="my-6 rounded-lg border border-[#E5DDD0] bg-white p-5 text-xs sm:text-sm text-[#1C1917] space-y-1.5 border-l-4 border-l-[#B35022] shadow-sm">
                <span className="font-mono text-[#B35022] uppercase text-xs tracking-wider font-semibold block">
                  {section.callout.title}
                </span>
                <p className="text-[#57534E] leading-relaxed">
                  {section.callout.text}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Related Practice Link */}
      <div className="rounded-xl border border-[#E5DDD0] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[11px] font-mono text-[#78716C] uppercase block font-semibold">
            Associated Practice Discipline
          </span>
          <span className="font-serif text-base font-bold text-[#1C1917]">
            {article.relatedServiceTitle}
          </span>
        </div>
        <Button
          href={`/services/${article.relatedServiceSlug}`}
          variant="secondary"
          size="sm"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
        >
          Explore Service
        </Button>
      </div>

      {/* Other Insights */}
      {otherArticles.length > 0 && (
        <div className="pt-8 border-t border-[#E5DDD0] space-y-6">
          <span className="font-mono text-xs uppercase tracking-wider text-[#78716C] block font-semibold">
            Recommended Next Reading
          </span>
          <div className="grid grid-cols-1 gap-6">
            {otherArticles.map((other) => (
              <div
                key={other.slug}
                className="rounded-xl border border-[#E5DDD0] bg-white p-6 hover:border-[#B35022]/40 transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#78716C] mb-2">
                    <span className="text-[#B35022] font-semibold">{other.category}</span>
                    <span>{other.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                    <Link href={`/insights/${other.slug}`} className="hover:text-[#B35022] transition-colors">
                      {other.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#57534E] mt-2 leading-relaxed">
                    {other.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5DDD0]">
                  <Link
                    href={`/insights/${other.slug}`}
                    className="text-xs font-mono text-[#B35022] font-semibold inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Closing CTA */}
      <div className="rounded-2xl border border-[#B35022]/20 bg-[#161514] text-[#FAF7F2] p-8 text-center space-y-4 shadow-sm">
        <h3 className="font-serif text-xl sm:text-2xl font-medium text-white">
          Audit Your Lead Economics & Qualification Rule
        </h3>
        <p className="text-xs sm:text-sm text-stone-400 max-w-lg mx-auto">
          Contact Range to review your advertising expenditure against verified sales acceptance benchmarks.
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Discuss a Growth Plan
          </Button>
        </div>
      </div>
    </article>
  );
}
