export interface FAQItem {
  id: string;
  category: "General" | "Services & Delivery" | "Philosophy & Guarantees" | "Commercial & Legal";
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const faqsData: FAQItem[] = [
  {
    id: "what-does-range-do",
    category: "General",
    question: "What does Range do?",
    answer:
      "Range provides performance marketing and revenue-growth diagnosis covering paid search and paid social architecture, demand and lead generation, landing pages, attribution, pipeline qualification, sales handoff, and growth experiments grounded in supplied unit economics.",
    featuredOnHome: true,
  },
  {
    id: "promise-roas",
    category: "Philosophy & Guarantees",
    question: "Do you promise a return on ad spend?",
    answer:
      "No. Range does not promise a particular return, advertising auction ranking, or future cost per sale. Advertising auctions, market conditions, competitor actions, and downstream sales execution are dynamic commercial variables that cannot be honestly guaranteed.",
    featuredOnHome: true,
  },
  {
    id: "unpaid-audit-reply-window",
    category: "Commercial & Legal",
    question: "Is there an unpaid audit or a fixed reply window?",
    answer:
      "No. Range does not offer an unpaid audit or commit to a fixed response time. Inquiries are reviewed against current operational capacity and commercial alignment.",
    featuredOnHome: true,
  },
  {
    id: "client-logos-testimonials",
    category: "Commercial & Legal",
    question: "Do you publish client logos, testimonials or company statistics?",
    answer:
      "No. There are no approved client logos, testimonials, or company statistics to publish. Range prioritizes strict client confidentiality and objective analytical demonstrations rather than vanity marketing social proof.",
    featuredOnHome: true,
  },
  {
    id: "who-is-legal-operator",
    category: "Commercial & Legal",
    question: "Who is the legal operator?",
    answer:
      "Range is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. Its registered office is located at 8 The Green, STE A, Dover, DE 19901, United States (registered agent address; not a visitor office).",
    featuredOnHome: true,
  },
  {
    id: "how-do-i-start",
    category: "General",
    question: "How do I start?",
    answer:
      "Visitors can use the contact page to describe their commercial offer, existing monthly media spend, current advertising channels, and how leads are currently qualified before entering sales review.",
    featuredOnHome: true,
  },
  {
    id: "organic-and-creator-services",
    category: "Services & Delivery",
    question: "Do you provide organic social media management or creator partnerships?",
    answer:
      "No. Range focuses strictly on paid media architecture, landing page conversion, attribution, and sales pipeline qualification. We do not provide organic social management, creator/influencer programs, on-chain analytics, or organic search (SEO) retainer programs.",
    featuredOnHome: false,
  },
  {
    id: "agency-vs-consultancy",
    category: "General",
    question: "How is Range different from a conventional advertising agency?",
    answer:
      "Traditional advertising agencies are typically incentivized to maximize media spend or report vanity metrics like clicks and raw form fills. Range operates as a performance intelligence practice that diagnoses the entire commercial chain—connecting ad spend directly to landing page behavior, lead qualification criteria, and closed sales economics.",
    featuredOnHome: false,
  },
  {
    id: "pricing-and-engagements",
    category: "Commercial & Legal",
    question: "How are advisory engagements structured?",
    answer:
      "Engagements are scoped individually based on diagnostic complexity, account structure, and technical instrumentation requirements. Range does not use standardized one-size-fits-all packages or lock clients into perpetual retainers with hidden fee structures.",
    featuredOnHome: false,
  },
  {
    id: "lead-vs-submission-distinction",
    category: "Philosophy & Guarantees",
    question: "Why do you distinguish between a submission and a qualified lead?",
    answer:
      "A submission is merely an unverified digital event on a website form. A qualified lead is an inquiry that has been vetted against objective commercial criteria—such as company size, decision-maker authority, budget availability, and operational timeline. Treating them as identical creates distorted acquisition economics.",
    featuredOnHome: false,
  },
];
