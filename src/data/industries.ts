export interface IndustryUseApplication {
  slug: string;
  name: string;
  badge: string;
  subtitle: string;
  coreChallenge: string;
  analyticalApproach: string[];
  keyDistinctions: {
    conventionalView: string;
    rangeApproach: string;
  }[];
  exampleApplication: string;
}

export const industriesData: IndustryUseApplication[] = [
  {
    slug: "b2b-services",
    name: "B2B Services",
    badge: "Consultative & Technical Services",
    subtitle: "Protecting consultative sales capacity by isolating qualified commercial opportunities.",
    coreChallenge:
      "Consultative B2B service firms often generate large volumes of unqualified contact inquiries that consume extensive partner or senior consultant time in fruitless discovery calls.",
    analyticalApproach: [
      "Define strict Sales Acceptance Criteria (SAC) based on company headcount, technical stack, and verified project urgency.",
      "Embed progressive qualification questions within conversion sequences to screen out job applicants and students.",
      "Track Cost Per Qualified Inquiry (CPQI) as the primary acquisition metric rather than raw cost per form fill.",
      "Align search keyword negative lists to eliminate informational and research query traffic.",
    ],
    keyDistinctions: [
      {
        conventionalView: "Maximize form inquiries to keep consultant calendars full.",
        rangeApproach: "Filter aggressively so consultants only speak with verified economic buyers.",
      },
      {
        conventionalView: "Report blended cost per lead across all inbound submissions.",
        rangeApproach: "Report cost per sales-accepted lead and calculate sales time saved.",
      },
    ],
    exampleApplication:
      "A specialized IT systems integrator running search campaigns can filter inquiries by enterprise infrastructure requirements before routing prospects to technical directors.",
  },
  {
    slug: "sales-assisted-software",
    name: "Sales-Assisted Software & SaaS",
    badge: "Enterprise & High-ACV SaaS",
    subtitle: "Connecting demo requests and trial signups directly to sales opportunity pipeline.",
    coreChallenge:
      "Product-led or sales-assisted software companies struggle when marketing counts signups and demo bookings that never convert into pipeline opportunities or active user adoption.",
    analyticalApproach: [
      "Distinguish between casual freemium signups, demo requests, and Sales-Qualified Opportunities (SQOs).",
      "Feed qualified CRM milestone stages (e.g., Opportunity Stage 2+) back into ad algorithms via server-side APIs.",
      "Analyze pipeline velocity and sales cycle duration by initial acquisition source to isolate true ROI drivers.",
      "Audit self-serve vs. sales-assisted onboarding paths to avoid cannibalizing high-value enterprise accounts.",
    ],
    keyDistinctions: [
      {
        conventionalView: "Celebrate low cost per demo booking regardless of prospect company size.",
        rangeApproach: "Calculate media cost per pipeline dollar generated within ICP target accounts.",
      },
      {
        conventionalView: "Treat all product signups as equal conversion signals.",
        rangeApproach: "Weight bidding algorithms toward accounts demonstrating multi-seat buying authority.",
      },
    ],
    exampleApplication:
      "A B2B SaaS platform optimizing LinkedIn and search spend to prioritize accounts with 100+ seats while routing sub-scale inquiries to self-serve documentation.",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    badge: "Direct-to-Consumer & Omnichannel",
    subtitle: "Grounded in genuine contribution margin after media expenditure and fulfillment.",
    coreChallenge:
      "D2C brands frequently celebrate high platform ROAS figures while operating at a net cash loss because their tracking ignores cost of goods, shipping, payment processing, returns, and agency fees.",
    analyticalApproach: [
      "Replace platform-reported blended ROAS with Contribution Margin 1 (CM1) and Contribution Margin 2 (CM2) analysis.",
      "Incorporate variable fulfillment, payment processing fees, and historical return rates into break-even targets.",
      "Separate first-order new customer acquisition costs from repeat purchaser revenue to measure true incrementality.",
      "Eliminate view-through attribution windows from paid social reports to prevent double-counting organic purchases.",
    ],
    keyDistinctions: [
      {
        conventionalView: "Scale spend based on in-platform 4.0x blended ROAS dashboards.",
        rangeApproach: "Scale spend based on net contribution dollars deposited after direct product and media costs.",
      },
      {
        conventionalView: "Claim full attribution for retargeting past customers who would have bought anyway.",
        rangeApproach: "Measure lift using holdout experiments to quantify genuine media incrementality.",
      },
    ],
    exampleApplication:
      "A premium consumer brand establishing allowable customer acquisition cost ceilings mapped to SKU-level gross margins rather than storewide averages.",
  },
  {
    slug: "professional-and-education",
    name: "Professional & Education Offers",
    badge: "Executive Education & Advisory",
    subtitle: "Structuring multi-tier qualification workflows for high-consideration offerings.",
    coreChallenge:
      "Executive programs and specialized training providers often face high drop-off rates between initial curriculum interest, application submission, and enrolled participant commitment.",
    analyticalApproach: [
      "Structure multi-stage inquiry funnels (Curriculum Guide -> Application -> Interview -> Enrollment).",
      "Model allowable acquisition costs against multi-year cohort value and referral probabilities.",
      "Deploy dedicated landing experiences focused on professional accreditation and career advancement outcomes.",
      "Implement lead scoring that measures depth of engagement with course syllabi prior to sales outreach.",
    ],
    keyDistinctions: [
      {
        conventionalView: "Drive traffic to broad course catalogs with diffuse conversion options.",
        rangeApproach: "Direct targeted traffic to singular program tracks with explicit qualification standards.",
      },
      {
        conventionalView: "Measure success by initial brochure downloads.",
        rangeApproach: "Measure efficiency by completed executive applications and cohort matriculation.",
      },
    ],
    exampleApplication:
      "A professional credentialing institute qualifying applicants based on verifiable years of managerial experience before scheduling admissions consultations.",
  },
];
