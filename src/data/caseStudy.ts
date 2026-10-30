export interface CaseStudyData {
  title: string;
  subtitle: string;
  disclaimer: string;
  context: string;
  parameters: {
    pilotLengthWeeks: number;
    mediaSpend: number;
    agencyFees: string;
    audienceGroups: number;
    landingPageVariants: number;
    formSubmissions: number;
    qualifiedLeads: number;
    costPerSubmission: number;
    qualifiedLeadRate: number;
    mediaCostPerQualifiedLead: number;
  };
  criticalInterpretations: string[];
  timeline: {
    week: string;
    phase: string;
    focus: string;
    actions: string[];
  }[];
  audienceStructure: {
    group: string;
    description: string;
    rationale: string;
  }[];
  landingPageStructure: {
    variant: string;
    hypothesis: string;
    focus: string;
  }[];
  qualificationRule: {
    ruleName: string;
    criteria: string[];
    disqualificationReasons: string[];
  };
  whatRealCaseStudyRequires: {
    requirement: string;
    explanation: string;
  }[];
}

export const illustrativeCaseStudy: CaseStudyData = {
  title: "A Six-Week Lead-Generation Pilot for an Example B2B Service",
  subtitle:
    "An illustrative scenario demonstrating how Range structures measurement, qualification, and media economics before scaling spend.",
  disclaimer:
    "Illustrative scenario — not a real client engagement or reported result. All metrics and structures are fabricated for methodological demonstration.",
  context:
    "This scenario models a hypothetical B2B technical advisory service testing customer acquisition via paid search and social channels over a six-week period. The primary objective is not to maximize vanity submission volume, but to establish a defensible baseline of qualified commercial inquiries under controlled parameters.",
  parameters: {
    pilotLengthWeeks: 6,
    mediaSpend: 18000,
    agencyFees: "Excluded (media expenditure only)",
    audienceGroups: 4,
    landingPageVariants: 3,
    formSubmissions: 600,
    qualifiedLeads: 90,
    costPerSubmission: 30, // $18,000 / 600
    qualifiedLeadRate: 0.15, // 90 / 600 = 15%
    mediaCostPerQualifiedLead: 200, // $18,000 / 90 = $200
  },
  criticalInterpretations: [
    "The $30.00 blended figure represents a cost per raw submission, NOT a cost per qualified lead and NOT a cost per closed sale.",
    "The 90 qualified leads are commercial conversations that met predefined criteria; they do NOT represent closed revenue or contracted clients.",
    "Media cost per qualified lead is $200.00 ($18,000 / 90), which is more than 6x higher than the headline cost per submission.",
    "Agency fees, creative production costs, and internal sales handling expenses are excluded from this media-only dataset.",
    "No return on ad spend (ROAS) or top-line revenue figure is calculated because closed-won revenue requires multi-month sales cycle maturation.",
    "This sample dataset is constructed for educational demonstration and does not guarantee future client performance.",
  ],
  timeline: [
    {
      week: "Weeks 1–2",
      phase: "Architecture & Instrumentation",
      focus: "Establishing definitions, negative lists, and server-side event tracking before initiating ad spend.",
      actions: [
        "Authored the non-negotiable Lead Qualification Rubric with sales leadership.",
        "Deployed 3 distinct landing page variants with strict UTM capture telemetry.",
        "Constructed 4 intent-isolated audience groups across search and professional social.",
        "Configured server-side event tracking to isolate verified submissions from accidental clicks.",
      ],
    },
    {
      week: "Weeks 3–4",
      phase: "Controlled Traffic & Query Isolation",
      focus: "Launching media at controlled daily budgets to observe query hygiene and form completion patterns.",
      actions: [
        "Initiated traffic across the 4 audience groups with capped daily budgets.",
        "Monitored search query logs daily to expand negative keyword lists against irrelevant job-seeker traffic.",
        "Reviewed initial form submissions with sales to verify that qualification fields were being completed accurately.",
      ],
    },
    {
      week: "Weeks 5–6",
      phase: "Qualification Readout & Economic Modeling",
      focus: "Consolidating 600 total submissions against the qualification rubric to establish true qualified lead unit economics.",
      actions: [
        "Reconciled the 600 raw submissions against sales acceptance tags, identifying 90 verified qualified inquiries.",
        "Calculated the true qualified lead rate (15%) and media cost per qualified lead ($200.00).",
        "Documented baseline unit economics to establish allowable CAC thresholds before any budget expansion.",
      ],
    },
  ],
  audienceStructure: [
    {
      group: "Audience Group A (High-Intent Search)",
      description: "Specific commercial problem queries with negative match guardrails.",
      rationale: "Captures buyers actively seeking advisory solutions for immediate operational challenges.",
    },
    {
      group: "Audience Group B (Competitor & Category Evaluation)",
      description: "Search terms evaluating alternatives to legacy enterprise solutions.",
      rationale: "Measures cost and qualification rates among buyers with established budgets comparing providers.",
    },
    {
      group: "Audience Group C (Target Account Firmographics)",
      description: "Professional social matched against verified company size (100–1,000 employees) and job function.",
      rationale: "Ensures exposure to verified decision-makers regardless of active search activity.",
    },
    {
      group: "Audience Group D (Engaged First-Party Retargeting)",
      description: "High-dwell website visitors who viewed technical service pages without submitting forms.",
      rationale: "Re-engages warm prospects with clarifying case material and focused commercial offers.",
    },
  ],
  landingPageStructure: [
    {
      variant: "Variant 1: Problem-Led Direct Response",
      hypothesis: "Focusing immediately on the cost of inaction will filter for urgency.",
      focus: "Technical breakdown of common operational failures and diagnostic steps.",
    },
    {
      variant: "Variant 2: Methodology & Process First",
      hypothesis: "Providing explicit transparency on project steps will build credibility with technical buyers.",
      focus: "Step-by-step engagement workflow and clear scope deliverables.",
    },
    {
      variant: "Variant 3: Commercial Economics & Diagnostic",
      hypothesis: "Leading with economics will attract senior financial and operational decision-makers.",
      focus: "Allowable CAC modeling framework and unit-economics diagnostic.",
    },
  ],
  qualificationRule: {
    ruleName: "B2B Technical Advisory Qualification Standard",
    criteria: [
      "Company headcount verified at 50+ full-time employees",
      "Inquirer holds VP, Director, or C-suite authority in operations, engineering, or growth",
      "Stated existing operational budget exceeds minimum engagement floor",
      "Confirmed timeline to initiate project within current or subsequent calendar quarter",
    ],
    disqualificationReasons: [
      "Individual job seekers, students, or academic researchers",
      "Companies below minimum operational scale or headcount threshold",
      "Inquiries seeking free advice without defined organizational commitment",
      "Submissions with invalid or disposable contact information",
    ],
  },
  whatRealCaseStudyRequires: [
    {
      requirement: "Formal Client Consent & Legal Release",
      explanation:
        "Real client data cannot be published without executed non-disclosure and marketing disclosure waivers protecting proprietary commercial metrics.",
    },
    {
      requirement: "Audited Financial & Bank Reconciliation",
      explanation:
        "Reported revenue figures must be verified against actual bank deposits and accounting records, accounting for refunds, cancellations, and payment processing fees.",
    },
    {
      requirement: "Multi-Quarter Cohort Maturity",
      explanation:
        "B2B sales cycles often require 90 to 180 days. A real case study must track cohort performance through complete sales maturation rather than premature attribution snapshots.",
    },
    {
      requirement: "Attribution Deduplication Proof",
      explanation:
        "Documentation demonstrating that claimed sales were not simultaneously claimed by organic search, direct relationships, or outbound sales teams.",
    },
    {
      requirement: "Fully Loaded Cost Accounting",
      explanation:
        "Inclusion of all associated costs: agency management fees, software subscriptions, creative production expenses, and internal sales development overhead.",
    },
  ],
};
