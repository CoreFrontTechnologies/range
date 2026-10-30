export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  number: string;
  tagline: string;
  summary: string;
  businessRelevance: string;
  addresses: string[];
  whoNeedsIt: string[];
  businessProblem: string;
  workInvolves: string[];
  methodologyApproach: string[];
  deliverables: string[];
  outOfScope: string[];
  evaluationCriteria: string[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "paid-search-and-social",
    number: "01",
    title: "Paid Search and Paid Social Architecture",
    shortTitle: "Search & Social Architecture",
    tagline: "Account structures designed for commercial intent, not algorithmic spend consumption.",
    summary:
      "A structured discipline for architecting search and social campaigns around high-intent audiences, disciplined keyword hierarchies, dedicated placement strategies, and strict conversion definitions.",
    businessRelevance:
      "Prevents ad platforms from auto-optimizing toward cheap, unvetted clicks that deplete budget without producing verifiable commercial inquiries.",
    addresses: [
      "Broad-match keyword bleed and wasteful search queries",
      "Overlapping ad sets competing against internal campaigns",
      "Audience fragmentation across social placements",
      "Platform algorithmic drift toward shallow micro-conversions",
      "Ad-to-landing-page messaging misalignment",
    ],
    whoNeedsIt: [
      "Growth leaders seeking disciplined media allocation across Google, Meta, or LinkedIn",
      "Founders whose advertising costs have risen without a proportional rise in qualified conversations",
      "Budget owners needing clear separation between branded capture, category demand, and cold prospecting",
    ],
    businessProblem:
      "Advertising algorithms are engineered to spend allocated daily budgets by bidding on the most readily available user interactions. When campaign structures lack strict match-type boundaries, negative keyword governance, and unambiguous conversion signals, media budgets flow naturally toward low-intent volume rather than defensible business demand.",
    workInvolves: [
      "Rigorous keyword taxonomy review and intent-tier segmentation",
      "Exclusionary architecture and negative keyword master mapping",
      "Audience cluster modeling (first-party lists, engagement thresholds, matched accounts)",
      "Ad creative hierarchy mapped directly to specific user problem states",
      "Placement control and inventory blacklisting to eliminate low-yield display networks",
      "Conversion tracking signal audit to isolate high-value actions from casual pageviews",
    ],
    methodologyApproach: [
      "Audit current query logs and placement reports to calculate true intent concentration.",
      "Re-segment campaign architecture into discrete intent tiers (high commercial intent, evaluation, research).",
      "Deploy dedicated landing destinations matched 1:1 with specific audience trigger conditions.",
      "Establish strict threshold rules so bids reflect downstream qualification rather than click volume.",
    ],
    deliverables: [
      "Comprehensive Account Architecture Map & Intent Taxonomy",
      "Negative Keyword & Placement Exclusion Master List",
      "Bidding & Budget Allocation Framework by Intent Tier",
      "Conversion Action Configuration Specification",
      "Campaign Governance & Query Hygiene Protocol",
    ],
    outOfScope: [
      "Execution of generic creative production or lifestyle brand photography",
      "Managing organic social media accounts or community engagement",
      "Guaranteeing specific auction positions, clicks, or platform CPC discounts",
    ],
    evaluationCriteria: [
      "Proportion of spend allocated to confirmed high-intent search terms and vetted audiences",
      "Reduction in irrelevant query impressions and wasted placement clicks",
      "Consistency of ad messaging with downstream landing page value propositions",
    ],
    faqs: [
      {
        question: "Do you manage campaigns directly or advise internal teams?",
        answer:
          "Range designs and implements the foundational architecture, and can either direct in-house specialists or supervise partner execution to ensure strict fidelity to the defined structure.",
      },
      {
        question: "Why do you separate branded search from non-branded campaigns?",
        answer:
          "Branded search captures existing demand created through other channels. Blending branded and non-branded metrics creates an artificial impression of efficiency while obscuring the true cost of acquiring uninitiated prospects.",
      },
    ],
  },
  {
    slug: "demand-and-lead-gen",
    number: "02",
    title: "Demand and Lead Generation",
    shortTitle: "Demand & Lead Generation",
    tagline: "Generating inquiries that meet explicit operational criteria before entering sales attention.",
    summary:
      "Systematic design of commercial offers, lead magnets, inquiry mechanics, and capture sequences engineered to isolate high-probability buyers from general traffic.",
    businessRelevance:
      "Eliminates the friction of sales teams wading through hundreds of low-intent form fills by embedding qualification filters directly into the acquisition sequence.",
    addresses: [
      "High form-fill volume yielding low sales acceptance rates",
      "Offers that attract students, competitors, or unqualified consumers",
      "Lack of clear criteria separating a casual contact from a qualified commercial inquiry",
      "Inconsistent inquiry handling between marketing generation and sales review",
    ],
    whoNeedsIt: [
      "B2B service providers whose consultative sales time is wasted on unqualified inquiries",
      "Sales leaders tired of receiving leads with incorrect company sizes, budgets, or authority",
      "Marketing directors accountable for sales acceptance rates, not just raw submission counts",
    ],
    businessProblem:
      "When marketing teams are incentivized purely on lead volume, the easiest lever is to lower form friction and make generic promises. This generates a high volume of form submissions that fail sales qualification, exhausting sales capacity and obscuring true customer acquisition costs.",
    workInvolves: [
      "Commercial offer restructuring to focus on specific economic and operational problems",
      "Form friction optimization (strategic qualification fields vs. unnecessary hurdles)",
      "Inquiry routing logic based on objective firmographic and intent attributes",
      "Development of high-utility B2B assets that attract decision-makers rather than researchers",
      "Clear differentiation between initial lead capture events and sales-ready meeting requests",
    ],
    methodologyApproach: [
      "Review historical closed deals to identify common criteria among buyers who actually converted.",
      "Codify those attributes into non-negotiable qualification criteria.",
      "Redesign lead capture forms and landing offers to filter against those criteria transparently.",
      "Align lead status definitions between advertising platforms, CRM stages, and sales reps.",
    ],
    deliverables: [
      "Commercial Offer Positioning & Value Proposition Matrix",
      "Lead Qualification Rubric (Non-Negotiable vs. Secondary Criteria)",
      "Form Field Architecture & Progressive Qualification Schema",
      "Lead Handoff SLA & Notification Protocol",
    ],
    outOfScope: [
      "Cold outbound telemarketing or unsolicited email scraping programs",
      "Guaranteed lead quotas or fixed cost-per-lead commitments",
      "Creator sponsorships or influencer marketing campaigns",
    ],
    evaluationCriteria: [
      "Sales Acceptance Rate (percentage of total submissions accepted as qualified opportunities)",
      "Decrease in sales time spent disqualifying spam or irrelevant inquiries",
      "Accuracy of prospect self-reported data against sales discovery findings",
    ],
    faqs: [
      {
        question: "Does increasing form friction decrease overall inquiry volume?",
        answer:
          "Yes, and that is often intentional. If 1,000 form submissions produce only 30 qualified conversations, tightening form criteria to produce 100 submissions of which 60 are qualified yields twice as many opportunities while sparing sales resources.",
      },
      {
        question: "How do you define a qualified lead in B2B?",
        answer:
          "A qualified lead must satisfy pre-agreed criteria such as company size, authority, verified need, and operational readiness, documented prior to campaign launch.",
      },
    ],
  },
  {
    slug: "landing-pages-and-conversion",
    number: "03",
    title: "Landing Pages and Conversion",
    shortTitle: "Landing Pages & Conversion",
    tagline: "Conversion experiences built around clarity, evidential proof, and friction-reduced action.",
    summary:
      "Designing, architecting, and optimizing high-clarity landing pages that maintain direct narrative continuity from paid media ads to the final conversion action.",
    businessRelevance:
      "A high-performing campaign with a weak landing page is simply an expensive method of purchasing bounce traffic.",
    addresses: [
      "High bounce rates following expensive paid ad clicks",
      "Message mismatch where ad promises are not immediately visible on page load",
      "Vague value propositions, dense jargon, or unverified marketing buzzwords",
      "Slow mobile loading speeds and clumsy conversion form experiences",
    ],
    whoNeedsIt: [
      "Organizations driving paid traffic to generic homepages rather than tailored landing pages",
      "Teams observing sharp drop-offs between ad clicks and form completions",
      "Performance marketers seeking controlled variant testing with statistical discipline",
    ],
    businessProblem:
      "Most landing pages fail not because of visual aesthetics, but because of cognitive friction. Visitors arriving from a specific search query or targeted ad are forced to navigate general menus, decode abstract slogans, or locate missing commercial details. Without immediate message reinforcement, visitors leave.",
    workInvolves: [
      "Single-purpose page architecture eliminating competing navigation links",
      "Information hierarchy design emphasizing proof, mechanism, and commercial clarity",
      "Ad-to-page headline continuity matching search query intent",
      "Mobile-first responsive layout with fast render speeds and zero layout shifts",
      "Conversion action engineering (multi-step vs single-step forms, field micro-copy)",
      "Pre-requisite testing variant design based on distinct behavioral hypotheses",
    ],
    methodologyApproach: [
      "Deconstruct incoming traffic sources to understand the explicit problem context of the searcher.",
      "Structure the page narrative: Problem Confirmation -> Operating Mechanism -> Evidentiary Proof -> Structured Offer -> Action.",
      "Eliminate visual bloat, irrelevant decorative assets, and unnecessary navigation exits.",
      "Establish conversion instrumentation to track field-level abandonment and scroll engagement.",
    ],
    deliverables: [
      "Dedicated Landing Page System Architecture & Wireframes",
      "Direct-Response Information Hierarchy & Copy Blueprint",
      "Mobile-Optimized Technical Specification (Core Web Vitals compliant)",
      "Form Interaction Schema & Drop-off Telemetry Spec",
      "Structured Variant Experimentation Plan",
    ],
    outOfScope: [
      "Complete corporate website redesigns unlinked to paid media traffic",
      "Subjective design revisions untethered to conversion hypothesis testing",
      "Guaranteed conversion rate multipliers or unverified CRO promises",
    ],
    evaluationCriteria: [
      "Form completion rate among verified target audience visitors",
      "Ad-to-page relevance score improvements across advertising accounts",
      "Mobile engagement duration and reduction in rapid bounce rates",
    ],
    faqs: [
      {
        question: "Why should we use dedicated landing pages instead of our homepage?",
        answer:
          "Homepages are designed for exploration by diverse audiences (investors, job seekers, partners, customers). Dedicated landing pages focus exclusively on converting a specific visitor segment around a single commercial action.",
      },
      {
        question: "Do you design landing pages or develop them?",
        answer:
          "Range designs the structural wireframe, information hierarchy, and copy framework, and can deliver complete production-ready code or guide internal engineering teams.",
      },
    ],
  },
  {
    slug: "attribution-and-analytics",
    number: "04",
    title: "Attribution and Analytics",
    shortTitle: "Attribution & Analytics",
    tagline: "Clean event pipelines and honest reporting that separate genuine impact from platform self-attribution.",
    summary:
      "Server-side tracking, verified conversion event taxonomies, and attribution models that reflect real-world customer journeys rather than vendor-biased platform claims.",
    businessRelevance:
      "Prevents businesses from double-counting revenue across multiple advertising platforms that all take credit for the same transaction.",
    addresses: [
      "Ad platforms reporting 3x more conversions than are actually recorded in the CRM",
      "Browser privacy restrictions (Safari ITP, ad-blockers) degrading client-side cookies",
      "Inflated ROAS metrics caused by platform view-through attribution defaults",
      "Disjointed reporting spreadsheets that take days to manually reconcile",
    ],
    whoNeedsIt: [
      "Marketing executives who cannot reconcile ad platform dashboards with bank account cash flow",
      "Technical marketing teams struggling with tracking degradation after privacy updates",
      "Leadership demanding defensible attribution data before allocating additional capital",
    ],
    businessProblem:
      "Every major advertising platform employs attribution windows and modeling techniques biased toward maximizing its own perceived contribution. When Meta, Google, and LinkedIn all claim full credit for the same deal, leadership is misled into over-investing in cannibalistic channels while starving true incremental drivers.",
    workInvolves: [
      "Server-side tracking implementation (CAPI, Google Tag Manager Server Container)",
      "First-party event taxonomy standardizing UTM parameters, click IDs, and session states",
      "Exclusion of view-through attribution from commercial return calculations",
      "CRM pipeline milestone tracking linked back to original campaign source parameters",
      "Documentation of measurement boundaries, data lag periods, and platform limitations",
    ],
    methodologyApproach: [
      "Map every digital touchpoint from initial ad impression to CRM closed-won deal.",
      "Audit tag managers to remove redundant, duplicate, or rogue event triggers.",
      "Deploy robust first-party server-side telemetry to capture verified conversion signals.",
      "Construct a unified reporting model that attributes value against verified CRM records.",
    ],
    deliverables: [
      "End-to-End Tracking Architecture Specification",
      "First-Party Event Taxonomy & UTM Governance Dictionary",
      "Server-Side Tagging Configuration Protocol",
      "Reconciled Marketing-to-CRM Attribution Model",
      "Attribution Limitations & Data Margin-of-Error Documentation",
    ],
    outOfScope: [
      "Implementing speculative on-chain analytics or third-party black-box attribution tools",
      "Promise of 100% deterministic tracking across cookieless environments",
      "Fabricating vanity attribution figures to validate pre-determined executive opinions",
    ],
    evaluationCriteria: [
      "Parity between reported platform conversions and verified CRM inquiries",
      "Complete capture of primary UTM parameters on 95%+ of recorded leads",
      "Elimination of double-counted revenue across multi-channel campaigns",
    ],
    faqs: [
      {
        question: "Can attribution ever be 100% accurate?",
        answer:
          "No. Cross-device usage, offline touchpoints, and privacy protections mean no digital attribution model is perfectly deterministic. Range treats attribution as a directional decision tool bounded by known margins of error, not an absolute truth.",
      },
      {
        question: "What is server-side tracking and why is it necessary?",
        answer:
          "Server-side tracking sends conversion data directly from your web server to advertising platforms rather than relying on browser-based scripts that are increasingly blocked by browser privacy controls.",
      },
    ],
  },
  {
    slug: "pipeline-and-sales-handoff",
    number: "05",
    title: "Pipeline Qualification and Sales Handoff",
    shortTitle: "Pipeline & Sales Handoff",
    tagline: "Bridging the operational chasm between marketing form submissions and accepted sales pipeline.",
    summary:
      "Standardizing qualification rules, lead scoring thresholds, routing logic, and mutual service-level agreements between marketing and sales teams.",
    businessRelevance:
      "Ensures that marketing spend translates into real sales meetings with viable prospects rather than contentious finger-pointing over lead quality.",
    addresses: [
      "Sales representatives complaining that marketing leads are a waste of time",
      "Leads sitting untouched in CRMs for days before initial outreach",
      "Undefined or conflicting definitions of what constitutes an MQL, SQL, and pipeline opportunity",
      "No feedback loop from sales back into ad platform optimization algorithms",
    ],
    whoNeedsIt: [
      "Companies with separate marketing and sales silos suffering from attribution blame",
      "Sales leaders whose reps bypass inbound leads to conduct manual prospecting",
      "Founders who see plenty of marketing submissions but stagnating closed deals",
    ],
    businessProblem:
      "A marketing lead that sits uncontacted for 48 hours has an exponentially lower conversion probability. Even worse, if sales reps repeatedly receive unqualified inquiries, they begin ignoring all inbound marketing leads. Without clear acceptance criteria and tight SLA enforcement, marketing dollars are effectively squandered at the handoff point.",
    workInvolves: [
      "Co-designing the Lead Qualification Rubric with active participation from sales leadership",
      "Establishing strict Sales Acceptance Criteria (SAC) and Sales Disqualification Codes",
      "Designing automated lead routing workflows based on geography, industry, and deal potential",
      "Implementing rapid-response notification systems and automated calendar booking handoffs",
      "Building the reverse telemetry pipeline to pass qualified sales stages back to ad platforms",
    ],
    methodologyApproach: [
      "Interview both marketing and sales teams to uncover friction points in the existing handoff.",
      "Codify unambiguous qualification standards in writing, signed off by both department heads.",
      "Configure CRM workflow rules to enforce response time SLAs and standardized qualification tagging.",
      "Feed verified qualified milestones (not just form fills) back into ad platform bidding algorithms.",
    ],
    deliverables: [
      "Marketing & Sales Alignment Charter & Service Level Agreement (SLA)",
      "Standardized Lead Stage Definitions (Submission -> MQL -> SAL -> SQL -> Opportunity)",
      "CRM Lead Routing & Qualification Stage Logic Map",
      "Sales Disqualification Reason Taxonomy",
      "Closed-Loop Offline Conversion Feedback Protocol",
    ],
    outOfScope: [
      "Direct management of sales personnel or conducting sales pitch training",
      "Writing cold email outreach sequences for manual sales development reps",
      "Resolving internal corporate political disputes unrelated to marketing handoffs",
    ],
    evaluationCriteria: [
      "Time-to-first-touch on newly submitted qualified inquiries",
      "Sales Acceptance Rate (percentage of inbound leads officially accepted by sales)",
      "Conversion rate from Sales Accepted Lead (SAL) to closed-won customer",
    ],
    faqs: [
      {
        question: "How do you handle disagreement between marketing and sales over lead quality?",
        answer:
          "Disagreements occur when criteria are subjective. Range eliminates ambiguity by establishing objective, verifiable criteria (e.g. verified company domain, stated annual budget, authority level) that leave no room for interpretation.",
      },
      {
        question: "Why is offline conversion tracking important for sales handoffs?",
        answer:
          "When ad algorithms only optimize for form submissions, they optimize for whoever fills out forms fastest. By feeding qualified sales stages back into the algorithm, platforms learn to bid for individuals who actually convert into sales pipeline.",
      },
    ],
  },
  {
    slug: "growth-experiments",
    number: "06",
    title: "Growth Experiments and Unit-Economics Diagnosis",
    shortTitle: "Experiments & Unit Economics",
    tagline: "Rigorous commercial modeling and controlled testing before capital is committed to scale.",
    summary:
      "Financial modeling of customer acquisition costs, gross margin contributions, and payback periods combined with hypothesis-driven testing of single acquisition variables.",
    businessRelevance:
      "Prevents scaling unviable unit economics where a business burns capital acquiring customers at a structural loss.",
    addresses: [
      "Increasing ad spend without knowing the maximum allowable acquisition cost",
      "Testing multiple variables simultaneously without statistical isolation",
      "Mistaking gross revenue for contribution margin after media and fulfillment costs",
      "Continuing to fund unprofitable channels based on optimistic lifetime value assumptions",
    ],
    whoNeedsIt: [
      "Founders preparing for a fundraising round or self-funded scaling phase",
      "CFOs and finance directors evaluating marketing budget requests against return thresholds",
      "Growth leaders who need a scientific framework for testing new channels or offers",
    ],
    businessProblem:
      "Scaling spend on broken unit economics accelerates financial loss, not profitability. Many businesses scale marketing budgets based on top-line revenue or target ROAS metrics without accounting for cost of goods sold, payment processing, sales commissions, client onboarding overhead, and payment collection lag.",
    workInvolves: [
      "Unit economics decomposition: Gross Margin, Contribution Margin 1 & 2, Payback Horizon",
      "Allowable Customer Acquisition Cost (CAC) ceiling calculation by channel",
      "Structured hypothesis design (Single-Variable Experiment Protocol)",
      "Sample size calculation and minimum detectable effect (MDE) validation",
      "Weekly experiment scorecard tracking validated learnings vs. invalid hypotheses",
      "Commercial scaling decision trees (Hold, Pivot, Scale, Terminate)",
    ],
    methodologyApproach: [
      "Ingest financial inputs: product pricing, COGS, sales cycle duration, and retention curves.",
      "Calculate allowable CAC ceilings under conservative, base, and aggressive scenarios.",
      "Formulate growth hypotheses with defined success thresholds prior to launching tests.",
      "Execute single-variable tests for minimum statistical durations, reading outcomes narrowly.",
    ],
    deliverables: [
      "Unit Economics Financial Model & Allowable CAC Dashboard",
      "Experimentation Protocol & Hypothesis Register",
      "Sample Size & Statistical Significance Calculator",
      "Channel Viability Diagnostic & Scale Readiness Assessment",
    ],
    outOfScope: [
      "General corporate bookkeeping, tax planning, or financial auditing services",
      "Guaranteeing profitable customer acquisition at arbitrary spend thresholds",
      "Running multi-variate tests with insufficient traffic to achieve statistical validity",
    ],
    evaluationCriteria: [
      "Clarity of maximum allowable customer acquisition costs across all offerings",
      "Ratio of structured experiments completed with definitive statistical conclusions",
      "Capital preserved by identifying and pausing unviable campaigns early",
    ],
    faqs: [
      {
        question: "How do you determine if a channel is ready to scale?",
        answer:
          "A channel is ready to scale only when unit economics are provably positive, the lead-to-opportunity pipeline has demonstrated stability over consecutive cycles, and incremental spend does not immediately experience severe diminishing returns.",
      },
      {
        question: "Why do you emphasize testing only one layer at a time?",
        answer:
          "When you simultaneously change an ad creative, a landing page, an offer, and a form, you cannot determine which change drove the outcome. Testing one isolated layer provides definitive, defensible data.",
      },
    ],
  },
];
