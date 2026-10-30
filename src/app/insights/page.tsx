import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { insightsData } from "@/data/insights";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights & Perspectives on Performance Economics",
  description:
    "Editorial research and analytical perspectives on customer acquisition costs, lead qualification, and defensible marketing economics.",
};

export default function InsightsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="terracotta" size="md">
          Intellectual Capital
        </Badge>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1C1917] tracking-tight leading-[1.15]">
          Perspectives on <span className="text-[#B35022]">Acquisition Economics</span> and Measurement.
        </h1>
        <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
          Substantial, evidence-based essays deconstructing digital advertising dogmas, platform attribution illusions, and lead qualification breakdowns.
        </p>
      </div>

      {/* Featured Editorial Articles */}
      <div className="space-y-10">
        {insightsData.map((article) => (
          <article
            key={article.slug}
            className="rounded-2xl border border-[#E5DDD0] bg-white p-8 lg:p-12 hover:border-[#B35022]/40 transition-colors shadow-sm group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#78716C] border-b border-[#E5DDD0] pb-4">
                <span className="text-[#B35022] font-semibold uppercase tracking-wider">
                  {article.category}
                </span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#A8A29E]" />
                    {article.readingTimeMinutes} min read
                  </span>
                  <span>Published: {article.publishedDate}</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] group-hover:text-[#B35022] transition-colors leading-tight">
                <Link href={`/insights/${article.slug}`}>
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm font-mono text-[#78716C] italic">
                &ldquo;{article.subtitle}&rdquo;
              </p>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-4xl">
                {article.summary}
              </p>

              {/* Key Takeaways Preview */}
              <div className="pt-4 border-t border-[#E5DDD0]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#78716C] block mb-2 font-semibold">
                  Key Thesis Points:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#57534E]">
                  {article.keyTakeaways.slice(0, 2).map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#B35022] font-mono text-xs">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#78716C]">
                Related Practice:{" "}
                <Link
                  href={`/services/${article.relatedServiceSlug}`}
                  className="text-[#1C1917] font-medium underline hover:text-[#B35022]"
                >
                  {article.relatedServiceTitle}
                </Link>
              </div>

              <Button
                href={`/insights/${article.slug}`}
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Read Complete Essay
              </Button>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Standards Notice */}
      <div className="rounded-xl border border-[#E5DDD0] bg-white p-6 text-xs text-[#78716C] leading-relaxed shadow-sm">
        <strong className="text-[#1C1917]">Editorial Discipline:</strong> Range does not publish AI-generated clickbait, sponsored guest posts, or fabricated marketing statistics. Every insight is written from first principles of corporate finance, media auction economics, and qualified pipeline operations.
      </div>
    </div>
  );
}
