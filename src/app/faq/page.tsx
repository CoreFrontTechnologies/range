"use client";

import React, { useState } from "react";
import { faqsData, FAQItem } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, HelpCircle, Search, Filter } from "lucide-react";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "General", "Philosophy & Guarantees", "Services & Delivery", "Commercial & Legal"];

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="lime" size="md">
          Commercial Standards
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
          Frequently Answered <span className="text-range-lime">Questions</span>.
        </h1>
        <p className="text-base sm:text-lg text-range-ivory-dim leading-relaxed">
          Unvarnished, transparent statements regarding our operational scope, billing structure, attribution methodologies, and commercial standards.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-xl border border-range-border bg-range-obsidian p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-range-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or terms..."
              className="w-full rounded border border-range-border bg-range-surface py-2 pl-9 pr-3 text-xs text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                  activeCategory === cat
                    ? "bg-range-lime text-range-charcoal font-bold"
                    : "bg-range-surface text-range-muted hover:text-range-ivory border border-range-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accordion Questions */}
      <div className="space-y-6">
        {filteredFaqs.length > 0 ? (
          <Accordion
            items={filteredFaqs.map((faq) => ({
              id: faq.id,
              title: faq.question,
              content: faq.answer,
              category: faq.category,
            }))}
            allowMultiple={true}
          />
        ) : (
          <div className="rounded-lg border border-range-border bg-range-surface p-12 text-center text-range-muted text-sm font-mono">
            No questions matching your search criteria. Try a different keyword or category.
          </div>
        )}
      </div>

      {/* Corporate Operator Footnote */}
      <div className="rounded-xl border border-range-border bg-range-surface p-6 text-xs text-range-muted space-y-2">
        <span className="font-mono text-range-ivory font-bold uppercase block text-[11px]">
          Operating Entity Disclosure:
        </span>
        <p className="leading-relaxed">
          Range is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States (Registered address: 8 The Green, STE A, Dover, DE 19901). Range does not provide unpaid audits, speculative speculative guarantees, or publish unverified statistics.
        </p>
      </div>

      {/* Conversion Banner */}
      <div className="rounded-xl border border-range-lime/30 bg-range-obsidian p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-range-ivory">
          Have a Question Not Listed Here?
        </h3>
        <p className="text-sm text-range-ivory-dim max-w-lg mx-auto">
          Contact our team directly through the growth consultation form with details of your current media situation.
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Contact Range
          </Button>
        </div>
      </div>
    </div>
  );
}
