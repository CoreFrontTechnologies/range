"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Send, Shield, Info, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

interface FormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  websiteUrl: string;
  businessType: string;
  servicesOfInterest: string[];
  advertisingChannels: string[];
  monthlyBudget: string;
  currentQualification: string;
  message: string;
}

const initialFormState: FormState = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  websiteUrl: "",
  businessType: "b2b-services",
  servicesOfInterest: [],
  advertisingChannels: [],
  monthlyBudget: "",
  currentQualification: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseStatus, setResponseStatus] = useState<{
    type: "idle" | "unconfigured" | "success" | "error";
    message: string;
    details?: string;
  }>({
    type: "idle",
    message: "",
  });

  const availableServices = [
    { id: "paid-search-social", label: "Paid Search & Social Architecture" },
    { id: "demand-lead-gen", label: "Demand & Lead Generation" },
    { id: "landing-pages-conversion", label: "Landing Pages & Conversion" },
    { id: "attribution-analytics", label: "Attribution & Analytics" },
    { id: "pipeline-sales-handoff", label: "Pipeline Qualification & Sales Handoff" },
    { id: "growth-experiments", label: "Growth Experiments & Unit Economics" },
  ];

  const channelOptions = [
    "Google Search",
    "Meta (Facebook/Instagram)",
    "LinkedIn Ads",
    "YouTube / Video",
    "Display / Programmatic",
    "Other Channels",
  ];

  const handleServiceToggle = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      servicesOfInterest: prev.servicesOfInterest.includes(serviceId)
        ? prev.servicesOfInterest.filter((s) => s !== serviceId)
        : [...prev.servicesOfInterest, serviceId],
    }));
  };

  const handleChannelToggle = (channel: string) => {
    setFormData((prev) => ({
      ...prev,
      advertisingChannels: prev.advertisingChannels.includes(channel)
        ? prev.advertisingChannels.filter((c) => c !== channel)
        : [...prev.advertisingChannels, channel],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResponseStatus({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.status === 503 || data.configured === false) {
        // Truthful disclosure: Inbox not yet configured
        setResponseStatus({
          type: "unconfigured",
          message: data.message || "Contact form is not currently accepting live submissions.",
          details:
            data.details ||
            "Production email credentials (RESEND_API_KEY) have not been provisioned in the hosting environment. In accordance with Range's brand transparency standards, submissions are not simulated or faked.",
        });
      } else if (res.ok) {
        setResponseStatus({
          type: "success",
          message: "Your inquiry has been received. Our team will review your commercial situation against current capacity.",
        });
        setFormData(initialFormState);
      } else {
        setResponseStatus({
          type: "error",
          message: data.error || "An error occurred while transmitting your inquiry. Please try again.",
        });
      }
    } catch (err) {
      setResponseStatus({
        type: "unconfigured",
        message: "Submission pipeline unconfigured.",
        details:
          "The contact endpoint is currently awaiting production environment variable configuration (RESEND_API_KEY). No fake delivery message is shown.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl border border-range-border bg-range-obsidian p-6 md:p-10 shadow-2xl">
      <div className="mb-8 border-b border-range-border pb-6">
        <Badge variant="lime" size="sm" className="mb-2.5">
          Commercial Engagement
        </Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-range-ivory">
          Initiate a Growth Diagnostic
        </h2>
        <p className="mt-2 text-sm md:text-base text-range-ivory-dim leading-relaxed">
          Provide accurate context regarding your commercial offer, media spend, and how inquiries are currently qualified before entering sales attention.
        </p>
      </div>

      {/* Security Warning Notice */}
      <div className="mb-8 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 flex items-start gap-3 text-xs text-amber-200/90">
        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold uppercase tracking-wider block text-amber-300 mb-0.5">
            Security & Confidentiality Protocol
          </span>
          <p className="leading-relaxed">
            Do not send customer lists, passwords or advertising account access through this form. Range requests technical credentials only under executed non-disclosure agreements via secure key management tools.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Name and Business Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-medium text-range-ivory mb-2">
              Full Name <span className="text-range-lime">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="e.g. Sarah Jenkins"
            />
          </div>

          <div>
            <label htmlFor="businessEmail" className="block text-xs font-medium text-range-ivory mb-2">
              Corporate / Business Email <span className="text-range-lime">*</span>
            </label>
            <input
              id="businessEmail"
              type="email"
              required
              value={formData.businessEmail}
              onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="sarah@yourcompany.com"
            />
          </div>
        </div>

        {/* Row 2: Company Name and Website URL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="companyName" className="block text-xs font-medium text-range-ivory mb-2">
              Company Name <span className="text-range-lime">*</span>
            </label>
            <input
              id="companyName"
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="Enterprise Technologies LLC"
            />
          </div>

          <div>
            <label htmlFor="websiteUrl" className="block text-xs font-medium text-range-ivory mb-2">
              Website URL <span className="text-range-lime">*</span>
            </label>
            <input
              id="websiteUrl"
              type="url"
              required
              value={formData.websiteUrl}
              onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
              placeholder="https://yourcompany.com"
            />
          </div>
        </div>

        {/* Row 3: Business Type & Monthly Media Budget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="businessType" className="block text-xs font-medium text-range-ivory mb-2">
              Business Model Classification
            </label>
            <select
              id="businessType"
              value={formData.businessType}
              onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
            >
              <option value="b2b-services">B2B Consultative or Technical Services</option>
              <option value="sales-assisted-saas">Sales-Assisted Software or SaaS</option>
              <option value="ecommerce">Ecommerce & Direct-to-Consumer</option>
              <option value="professional-education">Professional & Executive Education</option>
              <option value="other">Other Commercial Enterprise</option>
            </select>
          </div>

          <div>
            <label htmlFor="monthlyBudget" className="block text-xs font-medium text-range-ivory mb-2">
              Approximate Monthly Media Spend (USD, Optional)
            </label>
            <select
              id="monthlyBudget"
              value={formData.monthlyBudget}
              onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
              className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
            >
              <option value="">Select range...</option>
              <option value="under-10k">Under $10,000 / month</option>
              <option value="10k-25k">$10,000 – $25,000 / month</option>
              <option value="25k-50k">$25,000 – $50,000 / month</option>
              <option value="50k-100k">$50,000 – $100,000 / month</option>
              <option value="100k-plus">$100,000+ / month</option>
            </select>
          </div>
        </div>

        {/* Services of Interest */}
        <div>
          <label className="block text-xs font-medium text-range-ivory mb-2.5">
            Practice Areas of Interest (Select all that apply)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {availableServices.map((service) => {
              const isChecked = formData.servicesOfInterest.includes(service.id);
              return (
                <label
                  key={service.id}
                  className={`flex items-center gap-2.5 rounded border p-3 cursor-pointer text-xs transition-colors ${
                    isChecked
                      ? "border-range-lime bg-range-surface text-range-ivory"
                      : "border-range-border bg-range-surface/50 text-range-muted hover:border-range-border-highlight"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleServiceToggle(service.id)}
                    className="h-4 w-4 rounded border-range-border text-range-lime focus:ring-range-lime bg-range-charcoal"
                  />
                  <span>{service.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Current Channels */}
        <div>
          <label className="block text-xs font-medium text-range-ivory mb-2.5">
            Current Advertising Channels Operated
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {channelOptions.map((channel) => {
              const isChecked = formData.advertisingChannels.includes(channel);
              return (
                <label
                  key={channel}
                  className={`flex items-center gap-2 rounded border p-2.5 cursor-pointer text-xs transition-colors ${
                    isChecked
                      ? "border-range-lime bg-range-surface text-range-ivory"
                      : "border-range-border bg-range-surface/50 text-range-muted hover:border-range-border-highlight"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleChannelToggle(channel)}
                    className="h-3.5 w-3.5 rounded border-range-border text-range-lime focus:ring-range-lime bg-range-charcoal"
                  />
                  <span>{channel}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Current Qualification Process */}
        <div>
          <label htmlFor="currentQualification" className="block text-xs font-medium text-range-ivory mb-2">
            How Are Leads Currently Qualified Before Sales Outreach?
          </label>
          <textarea
            id="currentQualification"
            rows={2}
            value={formData.currentQualification}
            onChange={(e) => setFormData({ ...formData, currentQualification: e.target.value })}
            className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
            placeholder="e.g. Form captures company size; SDR team verifies budget on 15-minute qualification calls..."
          />
        </div>

        {/* Message / Primary Commercial Challenge */}
        <div>
          <label htmlFor="message" className="block text-xs font-medium text-range-ivory mb-2">
            Primary Commercial Challenge & Context <span className="text-range-lime">*</span>
          </label>
          <textarea
            id="message"
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full rounded border border-range-border bg-range-surface py-2.5 px-3.5 text-sm text-range-ivory focus:border-range-lime focus:outline-none focus:ring-1 focus:ring-range-lime"
            placeholder="Describe where the disconnect currently occurs between advertising expenditure, landing pages, tracking, and accepted sales pipeline..."
          />
        </div>

        {/* Submission Feedback Status Banners */}
        {responseStatus.type === "unconfigured" && (
          <div className="rounded-lg border border-amber-500/40 bg-range-surface p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-bold">
              <Info className="h-4 w-4" />
              <span>Submission Pipeline Status: Pending Inbox Credentials</span>
            </div>
            <p className="text-range-ivory-dim leading-relaxed">
              {responseStatus.details}
            </p>
            <div className="pt-2 border-t border-range-border/60 text-[11px] text-range-muted">
              <strong>Integration Path:</strong> To activate direct email routing, configure the <code className="text-range-lime font-mono">RESEND_API_KEY</code> and <code className="text-range-lime font-mono">CONTACT_NOTIFICATION_EMAIL</code> variables in your deployment environment.
            </div>
          </div>
        )}

        {responseStatus.type === "success" && (
          <div className="rounded-lg border border-range-lime/50 bg-range-lime-subtle p-4 text-xs flex items-center gap-2.5 text-range-lime font-medium">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <span>{responseStatus.message}</span>
          </div>
        )}

        {responseStatus.type === "error" && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-xs flex items-center gap-2.5 text-red-300 font-medium">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span>{responseStatus.message}</span>
          </div>
        )}

        {/* Action Button & Privacy Notice */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Button
            type="submit"
            size="lg"
            variant="primary"
            isLoading={isSubmitting}
            rightIcon={<Send className="h-4 w-4" />}
          >
            Submit Commercial Inquiry
          </Button>

          <p className="text-[11px] text-range-muted max-w-sm leading-normal">
            By submitting, you acknowledge that information provided will be evaluated strictly for commercial suitability. View our{" "}
            <Link href="/privacy" className="text-range-ivory underline hover:text-range-lime">
              Privacy and Legal Notice
            </Link>.
          </p>
        </div>
      </form>
    </div>
  );
}
