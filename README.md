# RANGE — Performance Marketing & Revenue-Growth Consultancy

> **"Understand what is being measured before increasing what is being spent."**

RANGE is a performance marketing and revenue-growth diagnosis practice focused on diagnosing and improving the relationship between advertising expenditure, lead generation, landing-page conversion, sales qualification, and revenue growth.

- **Brand:** RANGE
- **Operating Entity:** Nxtfluencez LLC
- **Company Registration:** Delaware, United States
- **Registered Address:** 8 The Green, STE A, Dover, DE 19901, United States *(Registered agent office; not a visitor office)*
- **Primary Positioning Statement:** *"Performance marketing built around qualified demand, measurable economics and decisions you can defend."*

---

## 1. Technological Architecture

Built using modern web standards for high performance, strict type safety, and zero layout shifts:

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict Mode)
- **Styling:** Tailwind CSS with bespoke brand tokens
- **Icons:** Lucide React
- **Typography:** Inter (body) & Geist-inspired high-contrast sans display
- **Form Architecture:** Built-in validation with truthful unconfigured inbox state handling
- **SEO & Discoverability:** Dynamic `sitemap.ts`, `robots.ts`, OpenGraph metadata, and Schema.org JSON-LD

---

## 2. Directory Structure

```
range/
├── .env.example                # Documented environment variables
├── .gitignore                  # Git ignore rules
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies and project scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.ts          # Custom design system tokens
├── tsconfig.json               # TypeScript compiler options
├── README.md                   # Project documentation
└── src/
    ├── app/
    │   ├── api/contact/route.ts# Validated contact submission endpoint
    │   ├── approach/page.tsx   # How We Work (Four-Step Methodology)
    │   ├── about/page.tsx      # Corporate identity & legal operator
    │   ├── contact/page.tsx    # Growth Consultation & Calculator
    │   ├── error.tsx           # Error boundary
    │   ├── faq/page.tsx        # Searchable FAQ directory
    │   ├── globals.css         # Brand colors, focus states, scrollbars
    │   ├── industries/page.tsx # Intended industry applications
    │   ├── insights/
    │   │   ├── page.tsx        # Editorial catalog
    │   │   └── [slug]/page.tsx # Full long-form analytical essays
    │   ├── layout.tsx          # Root layout, Header, Footer, JSON-LD
    │   ├── not-found.tsx       # Branded 404 handler
    │   ├── page.tsx            # Complete 12-section homepage
    │   ├── privacy/page.tsx    # Privacy, Security & Legal Notice
    │   ├── robots.ts           # Dynamic robots.txt
    │   ├── services/
    │   │   ├── page.tsx        # All 6 core services overview
    │   │   └── [slug]/page.tsx # Dedicated service detail pages
    │   ├── sitemap.ts          # Dynamic XML sitemap generator
    │   └── work/page.tsx       # Six-week illustrative B2B pilot study
    ├── components/
    │   ├── calculator/         # LeadEconomicsCalculator component
    │   ├── forms/              # ContactForm component
    │   ├── layout/             # Header, Footer
    │   ├── ui/                 # Logo, Button, Badge, Accordion
    │   └── visualizations/     # HeroFunnel, MeasurementDistinction, CaseStudyFunnel, MethodologyDiagram
    ├── data/                   # Structured source-of-truth datasets
    │   ├── caseStudy.ts        # Fictional B2B pilot dataset & analysis
    │   ├── faqs.ts             # Complete FAQ directory
    │   ├── industries.ts       # 4 industry sectors and approaches
    │   ├── insights.ts         # Educational essays & takeaways
    │   ├── methodology.ts      # 4-step framework details
    │   └── services.ts         # 6 core practice areas
    └── lib/
        └── utils.ts            # Formatting and class merging helpers
```

---

## 3. The Six Core Practice Disciplines

1. **Paid Search and Paid Social Architecture** (`/services/paid-search-and-social`)
2. **Demand and Lead Generation** (`/services/demand-and-lead-gen`)
3. **Landing Pages and Conversion** (`/services/landing-pages-and-conversion`)
4. **Attribution and Analytics** (`/services/attribution-and-analytics`)
5. **Pipeline Qualification and Sales Handoff** (`/services/pipeline-and-sales-handoff`)
6. **Growth Experiments and Unit-Economics Diagnosis** (`/services/growth-experiments`)

---

## 4. The Four-Step Methodology

1. **Write the definitions:** Codify non-negotiable qualification criteria and milestone definitions before spending media.
2. **Trace the path:** Deploy first-party server-side telemetry from ad impression to closed CRM revenue.
3. **Test one layer:** Isolate single variables under controlled sample sizes.
4. **Read it narrowly:** Interpret data strictly within documented scope without premature extrapolation.

---

## 5. Contact Form & Inbox Delivery Setup

In accordance with Range's brand transparency standards, the contact form does not simulate a fake success message when unconfigured.

### Connecting Live Email Delivery:
1. Create a [Resend](https://resend.com) account or use an equivalent SMTP/API service.
2. Verify your sending domain (e.g. `rangeconsulting.com`).
3. Add the following environment variables to your deployment environment (or `.env.local`):
   ```bash
   RESEND_API_KEY=re_your_api_key_here
   CONTACT_NOTIFICATION_EMAIL=inquiries@yourdomain.com
   CONTACT_FROM_EMAIL="RANGE Notifications <notifications@yourdomain.com>"
   ```
4. Once deployed with these keys, inquiries submitted through `/contact` will automatically dispatch formatted HTML notifications to your inbox.

---

## 6. Development & Build Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 7. Legal Governance & Intellectual Property

RANGE is a brand of **Nxtfluencez LLC**, registered in Delaware, United States. All rights reserved.
