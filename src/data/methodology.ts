export interface MethodologyStep {
  step: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  coreRule: string;
  detailedExecution: string[];
  failureModesAvoided: string[];
  deliverableArtifact: string;
}

export const methodologySteps: MethodologyStep[] = [
  {
    step: "Step 01",
    number: "01",
    title: "Write the Definitions",
    tagline: "Codifying objective qualification rules and event milestones before committing a dollar of media spend.",
    summary:
      "Every marketing failure begins with ambiguous language. Before campaigns launch, Range establishes written definitions for impressions, clicks, form submissions, sales-accepted leads, pipeline opportunities, and closed deals.",
    coreRule: "If a milestone cannot be objectively verified by both marketing and sales, it cannot be used as an optimization metric.",
    detailedExecution: [
      "Author the Sales Acceptance Criteria (SAC) with explicit firmographic and authority thresholds.",
      "Codify the distinction between media-only costs, fully loaded acquisition costs, and contribution margins.",
      "Establish non-negotiable negative qualification criteria (student filters, consumer exclusions, invalid domains).",
      "Draft the mutual SLA defining response-time obligations and lead-status updates.",
    ],
    failureModesAvoided: [
      "Optimizing ad algorithms toward accidental form submissions or spam bots.",
      "Marketing and sales teams disputing lead quality after ad budgets have already been exhausted.",
      "Reporting blended figures that obscure unviable sub-channels.",
    ],
    deliverableArtifact: "Lead Qualification Rubric & Commercial Taxonomy Charter",
  },
  {
    step: "Step 02",
    number: "02",
    title: "Trace the Path",
    tagline: "Instrumenting end-to-end technical telemetry from ad click to verified bank deposit.",
    summary:
      "Tracking cannot rely on client-side browser cookies subject to ad-blockers and privacy degradation. Range instruments a resilient server-side telemetry pipeline that reconciles platform signals with CRM records.",
    coreRule: "Track the user journey at every handoff point so drop-offs are isolated to specific operational layers.",
    detailedExecution: [
      "Deploy server-side Conversions API (CAPI) and first-party event tagging infrastructure.",
      "Implement persistent UTM parameter and click ID capture through form submissions directly into the CRM.",
      "Audit tag managers to eliminate duplicate triggers and inflated conversion counts.",
      "Construct a unified attribution dashboard reconciling ad platform reports with confirmed accounting entries.",
    ],
    failureModesAvoided: [
      "Ad platforms taking double-credit for the same conversion event.",
      "Losing attribution visibility due to browser cookie restrictions (ITP/Safari).",
      "Inability to determine which original search keyword or ad creative generated a closed-won customer.",
    ],
    deliverableArtifact: "Server-Side Telemetry Blueprint & UTM Governance Protocol",
  },
  {
    step: "Step 03",
    number: "03",
    title: "Test One Layer",
    tagline: "Isolating single variables under controlled conditions rather than altering multiple variables at once.",
    summary:
      "When a business changes its ad creative, landing page headline, pricing offer, and targeting parameters simultaneously, it learns nothing from the outcome. Range enforces disciplined, single-variable experimentation.",
    coreRule: "Never adjust an upstream variable (targeting) and a downstream variable (landing page) in the same experimental cycle.",
    detailedExecution: [
      "Formulate explicit null and alternative hypotheses with predefined success and failure thresholds.",
      "Calculate required sample sizes and minimum detectable effects before launching tests.",
      "Hold audience targeting constant when testing ad creative; hold ad creative constant when testing landing pages.",
      "Enforce minimum run durations to prevent knee-jerk changes based on statistical noise.",
    ],
    failureModesAvoided: [
      "Misattributing performance improvements to creative changes when landing page changes caused the lift.",
      "Prematurely killing viable campaigns before achieving statistical significance.",
      "Wasting testing budgets on low-impact micro-tweaks (e.g., button colors) instead of structural value propositions.",
    ],
    deliverableArtifact: "Single-Variable Experiment Register & Statistical Calculator",
  },
  {
    step: "Step 04",
    number: "04",
    title: "Read It Narrowly",
    tagline: "Interpreting outcomes strictly within their documented scope and avoiding premature extrapolations.",
    summary:
      "Data must be interpreted with intellectual honesty. A decrease in cost per submission is not a decrease in CAC. A successful 6-week pilot is not proof of permanent market scalability. Range reads metrics narrowly and defends every decision with verified evidence.",
    coreRule: "Do not extrapolate top-line scalability from low-spend exploratory tests without accounting for auction saturation.",
    detailedExecution: [
      "Separate media costs from agency management and internal operational overhead in all unit economics models.",
      "Evaluate performance at the cohort maturation point rather than interim reporting snapshots.",
      "Subject positive test results to stress-testing (e.g., volume scaling, auction elasticity analysis).",
      "Deliver transparent post-mortem readouts that document both validated hypotheses and disproven assumptions.",
    ],
    failureModesAvoided: [
      "Assuming a 15% conversion rate achieved on a $5,000 budget will hold at $50,000.",
      "Celebrating cosmetic dashboard improvements while cash flow remains negative.",
      "Defending failing marketing strategies through cherry-picked vanity metrics.",
    ],
    deliverableArtifact: "Post-Experiment Analytical Diagnostic & Capital Allocation Framework",
  },
];
