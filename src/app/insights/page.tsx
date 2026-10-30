import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { insightsData } from "@/data/insights";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Clock, BookOpen, Layers } from "lucide-react";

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
        <Badge variant="lime" size="md">
          Intellectual Capital
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          Perspectives on <span className="text-range-lime">Acquisition Economics</span> and Measurement.
        </h1>
        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          Substantial, evidence-based essays deconstructing digital advertising dogmas, platform attribution illusions, and lead qualification breakdowns.
        </p>
      </div>

      {/* Featured Editorial Articles */}
      <div className="space-y-10">
        {insightsData.map((article, index) => (
          <article
            key={article.slug}
            className="rounded-2xl border border-range-border bg-range-obsidian p-8 lg:p-12 hover:border-range-lime/50 transition-colors group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-range-muted border-b border-range-border pb-4">
                <span className="text-range-lime font-bold uppercase tracking-wider">
                  {article.category}
                </span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-range-muted" />
                    {article.readingTimeMinutes} min read
                  </span>
                  <span>Published: {article.publishedDate}</span>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory group-hover:text-range-lime transition-colors leading-tight">
                <Link href={`/insights/${article.slug}`}>
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm font-mono text-range-muted italic">
                "{article.subtitle}"
              </p>

              <p className="text-sm sm:text-base text-range-ivory-dim leading-relaxed max-w-4xl">
                {article.summary}
              </p>

              {/* Key Takeaways Preview */}
              <div className="pt-4 border-t border-range-border/50">
                <span className="text-[11px] font-mono uppercase tracking-wider text-range-muted block mb-2">
                  Key Thesis Points:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-range-ivory-dim">
                  {article.keyTakeaways.slice(0, 2).map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-range-lime font-mono text-xs">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-range-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs font-mono text-range-muted">
                Related Practice:{" "}
                <Link
                  href={`/services/${article.relatedServiceSlug}`}
                  className="text-range-ivory underline hover:text-range-lime"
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
      <div className="rounded-xl border border-range-border bg-range-surface p-6 text-xs text-range-muted leading-relaxed">
        <strong>Editorial Discipline:</strong> Range does not publish AI-generated clickbait, sponsored guest posts, or fabricated marketing statistics. Every insight is written from first principles of corporate finance, media auction economics, and qualified pipeline operations.
      </div>
    </div>
  );
}
