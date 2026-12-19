import type { Project } from "./types";

/**
 * Case studies. Order here = default display order.
 * `featured` projects surface on the home page; all appear in /work.
 * Every project follows the same 8-section structure:
 *   summary · overview · problem · solution · results · keyFeatures · technicalDetails · lessons
 */
export const projects: Project[] = [
  {
    slug: "crossroads",
    name: "Crossroads",
    industry: "PropTech · Real Estate",
    industryId: "proptech",
    role: "AI Engineer",
    period: "2025",
    status: "Active development",
    accent: "amethyst",
    featured: true,
    links: [
      { label: "Live site", url: "https://crossroadai.io/", kind: "live" },
      { label: "Demo", url: "https://crossroad-taupe.vercel.app/", kind: "live" },
    ],
    tagline: "AI property-appraisal assistant — RAG + vision producing compliant valuation narratives.",
    summary:
      "An AI assistant that reads property PDFs, extracts facts via vision, and assesses UAD quality and condition to produce USPAP-compliant narrative reports — pairing a RAG pipeline with deterministic business-rule guardrails.",
    overview:
      "Crossroads is an AI assistant for property appraisal. It ingests property PDFs, extracts facts with vision, and produces USPAP-compliant valuation narratives. I built the reasoning pipeline. The core challenge is correctness: appraisal has hard rules, and a fluent-but-wrong rating is worse than no answer — so the system layers deterministic guardrails on top of probabilistic LLM output rather than trusting the model to follow the rules on its own.",
    stack: [
      "RAG", "OpenAI GPT-4o", "pgvector", "Google Gemini (vision)", "text-embedding-3-large",
      "Next.js 14", "TypeScript", "React 18", "Supabase", "PostgreSQL", "Zod",
      "Tailwind CSS", "react-markdown", "Playwright", "Vitest", "Vercel",
    ],
    metrics: [
      { value: "2-pass", label: "reasoning pipeline" },
      { value: "12", label: "priority-ranked knowledge docs" },
      { value: "Q/C", label: "guardrail engine" },
    ],
    problem:
      "Appraisal narratives must follow strict UAD/USPAP rules. A raw LLM will happily rate a production-builder home Q1 or call a 20-year-old property C1 — both wrong. The system needed correctness guarantees, not just fluent prose.",
    solution: [
      "Built a two-pass pipeline: Pass A extracts facts, Pass B reasons and validates against a ranked knowledge base.",
      "Used Gemini vision to extract structured JSON from PDFs and cross-validate gross living area against MLS text.",
      "Implemented a guardrail layer that overrides the model post-generation when business rules are violated.",
      "Added a correction feedback loop so user fixes feed future runs.",
    ],
    results: [
      "A reasoning pipeline that produces compliant narratives while refusing to violate UAD/USPAP rules.",
      "A regression suite that locks in correct behaviour on known edge cases as prompts evolve.",
    ],
    keyFeatures: [
      "Vision-driven PDF fact extraction with metadata pinned to embedding chunks.",
      "Deterministic guardrails layered on probabilistic LLM output.",
      "Banned-word normalization for USPAP compliance (e.g. 'master bedroom' → 'primary bedroom').",
      "Playwright E2E + Vitest unit coverage of the reasoning pipeline.",
    ],
    technicalDetails: [
      "RAG retrieval over Supabase pgvector with priority tiers (ExtractedFacts > User Text > KB Rules > Model Prior).",
      "Guardrails block Q1 for production builders without luxury signals, force C1/C2 for new construction, and downgrade C1 when effective age or property age contradicts it.",
      "Versioned output contracts validated with Zod; a regression test suite scripts edge cases.",
      "OpenAI text-embedding-3-large (3072-dim) with retry logic for quota/transient errors.",
    ],
    lessons: [
      "LLMs are great at drafting and terrible at rules — wrapping generation in a deterministic guardrail layer was what made the output trustworthy.",
      "A fixed conflict-priority order (ExtractedFacts > User Text > KB Rules > Model Prior) resolved contradictions predictably instead of letting the model 'decide'.",
      "Cross-validating vision-extracted numbers against the source text caught hallucinated figures before they ever reached a report.",
    ],
  },
  {
    slug: "fittish",
    name: "Fittish",
    industry: "Health & Fitness",
    industryId: "fitness",
    role: "Full-Stack & Mobile Engineer",
    period: "2024 — 2025",
    status: "Active development",
    accent: "grass",
    featured: true,
    client: "Fittish",
    links: [
      { label: "App Store", url: "https://apps.apple.com/pk/app/fittish-ai/id6745184307", kind: "appstore" },
    ],
    tagline: "AI fitness & nutrition app — a LangChain/LangGraph agent graph builds each personalized plan.",
    summary:
      "A fitness SaaS pairing a clean-architecture NestJS backend with an Expo React Native app — AI generates personalized workout and meal plans, HealthKit/Health Connect sync real data, and Stripe + RevenueCat handle subscriptions.",
    overview:
      "Fittish is a consumer fitness product: a clean-architecture NestJS backend feeding an Expo React Native app on iOS and Android. I built across both. The hard part isn't the UI — it's generating genuinely personalized plans from a structured assessment, syncing against the user's real device health data, and monetizing reliably. The backend owns AI plan generation and the job queue; the app owns a polished, offline-tolerant experience.",
    stack: [
      "LangChain", "LangGraph", "OpenAI GPT-4o", "TypeScript", "NestJS 11", "Prisma ORM", "PostgreSQL",
      "Redis", "BullMQ", "Tavily", "Apple HealthKit", "Google Health Connect", "Stripe",
      "RevenueCat", "Edamam", "ExerciseDB", "Google & Apple Sign-In", "Mailgun", "React 19", "React Native 0.79",
      "Expo 53", "Expo Router", "EAS", "NativeWind", "TanStack Query", "Zustand", "AWS S3",
      "AWS ECS", "Docker", "GitHub Actions",
    ],
    metrics: [
      { value: "AI", label: "plan generation" },
      { value: "iOS + Android", label: "via Expo EAS" },
      { value: "20+", label: "backend domain entities" },
      { value: "177+", label: "mobile components" },
    ],
    problem:
      "Generic fitness apps hand users static plans. Fittish needed to generate genuinely personalized training and nutrition from a structured assessment, sync against the user's real device health data, and monetise through subscriptions — all on iOS and Android from one codebase.",
    solution: [
      "Built the backend on clean architecture (core / application / infrastructure) with dedicated modules for exercise, meal, workout, assessment, recommendation engine, subscription and notifications.",
      "Implemented AI plan generation with OpenAI and a LangChain/LangGraph agent graph for multi-step recommendations.",
      "Developed the Expo app with file-based routing grouped by flow: assessment, plan, meal, profile, health.",
      "Integrated Apple HealthKit and Google Health Connect for real-time health metrics.",
    ],
    results: [
      "Production EAS builds with OTA updates shipping across iOS and Android.",
      "E2E-tested backend with Dockerized multi-stage deploys.",
    ],
    keyFeatures: [
      "AI workout + meal plan generation from a multi-type assessment questionnaire.",
      "Nutrition tracking with macros, micronutrients and recipe-from-URL extraction, backed by Edamam nutrition data and ExerciseDB.",
      "Real-time HealthKit / Health Connect sync (steps, weight, calories, heart rate).",
      "Streaks, goal dashboards and a categorized push-notification center.",
    ],
    technicalDetails: [
      "BullMQ + Redis job queue powers scheduled, retry-safe push notifications.",
      "Subscriptions via dual Stripe + RevenueCat integration with webhook-driven lifecycle.",
      "Plan versioning state machine (DRAFT / ACTIVE / SAVED / COMPLETED) with recurrence patterns.",
      "Zustand for lightweight client state, TanStack Query for server-state caching, NativeWind for styling.",
      "EAS build pipeline with development / preview / production channels and OTA updates.",
    ],
    lessons: [
      "An LLM agent graph (LangGraph) produced better, more controllable multi-step plans than a single mega-prompt — each step could be validated independently.",
      "Running notifications through a BullMQ queue with retries made delivery dependable; fire-and-forget would have dropped messages silently.",
      "Dual Stripe + RevenueCat integration added redundancy but also complexity — reconciling subscription state across both via webhooks was where most edge cases lived.",
    ],
  },
  {
    slug: "langgraph-policy-agent",
    name: "LangGraph Policy Agent",
    industry: "Open Source · Python AI Agent",
    industryId: "devtools",
    role: "Creator",
    period: "2026",
    status: "Published",
    accent: "diamond",
    featured: true,
    links: [
      { label: "GitHub", url: "https://github.com/syedharis14/langgraph-policy-agent", kind: "github" },
    ],
    tagline: "Open-source Python RAG agent that answers with verified quotes, or refuses.",
    summary:
      "A LangGraph agent that answers questions about company policies. Every quote and figure is checked against the source in plain Python before the answer is shown, and the agent refuses when the documents don't hold the answer.",
    overview:
      "Policy questions are an awkward case for RAG: old and new versions look almost the same, a wrong figure sounds as confident as a right one, and some questions have no answer in the documents. This project handles each of those on purpose. The policies are fictional, so the code, documents, tests and evaluation set are all public.",
    stack: [
      "Python", "LangGraph", "LangChain", "RAG", "Pydantic", "FastEmbed", "BM25", "NumPy",
      "pytest", "Ruff", "uv", "GitHub Actions",
    ],
    metrics: [
      { value: "32/34", label: "right section ranked first" },
      { value: "34/34", label: "right section in top 5" },
      { value: "21", label: "automated tests" },
      { value: "37", label: "policy sections in the test set" },
    ],
    problem:
      "A RAG demo is easy to build and hard to trust. The agent needed to prefer current policies over replaced ones, show where each answer came from, and say so when it doesn't know.",
    solution: [
      "Built a LangGraph state graph with plan, retrieve, grade, draft and verify steps, and a refusal path.",
      "Limited it to two searches and two drafts, so it ends in a checked answer or a refusal.",
      "Put the final check in plain code: quotes must appear in the cited section, and figures must appear in the source or the question.",
      "Filtered replaced policies by metadata instead of asking the model to spot the newer version.",
    ],
    results: [
      "Vector search with the old-policy filter ranked the right section first for 32 of 34 test questions, on a small set of 37 policy sections.",
      "Hiding replaced policies moved 6 more questions to first place.",
    ],
    keyFeatures: [
      "Answers come with word-for-word quotes and section references.",
      "A trace mode that prints each step the agent takes.",
      "Local embeddings, so retrieval can be evaluated without an API key.",
    ],
    technicalDetails: [
      "Structured output with Pydantic schemas for planning, grading and drafting.",
      "A rejected draft is retried once with the exact reason it failed.",
      "Tests use a scripted model, so both retry loops and the refusal path run in CI without a key.",
    ],
    lessons: [
      "Measure before trusting a default. I started with hybrid search, but it ranked 23 of 34 first against 32 for plain vector search, so I switched.",
    ],
  },
  {
    slug: "calculum",
    name: "Calculum AI",
    industry: "Fintech · Procurement AI",
    industryId: "fintech",
    role: "Senior Software Engineer",
    period: "2026 — Present",
    status: "Active development",
    accent: "amethyst",
    featured: true,
    client: "Calculum",
    links: [{ label: "Website", url: "https://www.calculum.ai/", kind: "live" }],
    tagline: "AI agents that prepare supplier payment-term negotiations, with evidence behind every brief.",
    summary:
      "A procurement negotiation platform that combines supplier data, payment-term intelligence and company policy. AI agents find negotiation opportunities and write evidence-backed briefs, using RAG over contracts, policies and negotiation history.",
    overview:
      "Calculum helps procurement and finance teams negotiate better payment terms with suppliers. I was a senior software engineer on the team that built it. The platform covers the full path: ingesting supplier records and contracts, assembling context for an agent, generating a brief, modelling the financial scenarios, and tracking what was actually agreed.",
    stack: [
      "AI Agents", "RAG", "LLM", "Document Ingestion", "Scenario Analysis",
      "Approval Workflows", "NPM Package", "JWT", "Azure AD B2C",
    ],
    problem:
      "The facts behind a payment-term negotiation are spread across supplier records, invoices, purchase orders, contracts and internal policy. An AI-written brief is only useful if a negotiator can see where each claim came from, and if a projected saving is never mistaken for a realized one.",
    solution: [
      "We built ingestion and normalization for supplier records, invoices, purchase orders and contract payment terms.",
      "We built AI agents that assemble supplier context, identify negotiation opportunities and generate evidence-backed briefs.",
      "We implemented RAG over contracts, policies and negotiation history, so briefs draw on the company's own documents.",
      "We added approval workflows between an AI-generated opportunity and an agreed term.",
    ],
    keyFeatures: [
      "Auditable scenario analysis for payment terms, early-payment discounts and working-capital impact.",
      "Tracking that keeps projected opportunities, agreed terms and realized outcomes separate.",
      "A chatbot packaged as an NPM module and embedded in a client's own platform.",
    ],
    technicalDetails: [
      "The embedded chatbot bridges cookie-based authentication and JWT / Azure AD B2C authentication across domains.",
      "Supplier, invoice, purchase-order and contract data is normalized before it reaches the agents.",
    ],
  },
  {
    slug: "powerray",
    name: "PowerRay",
    industry: "Solar Construction · Enterprise AI",
    industryId: "construction",
    role: "Senior Software Engineer",
    period: "2025 — 2026",
    status: "Shipped",
    accent: "gold",
    featured: true,
    client: "PowerRay",
    links: [{ label: "Website", url: "https://www.powerray.com/", kind: "live" }],
    tagline: "Enterprise AI knowledge platform with source-backed answers and agents that act only on approval.",
    summary:
      "An AI knowledge and operations platform for a solar construction company. Staff get source-backed answers from internal documents, and AI agents retrieve business data, prepare reports and carry out approved tasks.",
    overview:
      "PowerRay's platform gives operations, safety, finance and HR one place to ask questions of the company's own documents and data. I was a senior software engineer on the team that built it, from document ingestion through to the deployed UI. Access control, approvals and evaluation were part of the system alongside the retrieval and agent work.",
    stack: [
      "RAG", "AI Agents", "Vector Search", "LLM Evaluation", "Document Ingestion",
      "Summarization", "Google SSO", "RBAC", "Approval Workflows",
    ],
    problem:
      "Company knowledge sat in internal documents used by several departments. An assistant over that material has to show its sources, respect who is allowed to see what, and never take an action nobody signed off on.",
    solution: [
      "We built vector-search and RAG pipelines that return source-backed answers from internal documents.",
      "We built AI agents that retrieve business data, prepare reports and execute approved tasks.",
      "We put approval workflows in front of agent actions, so a person stays in control.",
      "We set up evaluation workflows to track quality instead of judging answers by feel.",
    ],
    keyFeatures: [
      "Answers that point back to the internal documents they came from.",
      "Summarization and reporting for operations, safety, finance and HR.",
      "Google SSO with department-level access control.",
    ],
    technicalDetails: [
      "Evaluation tracks response quality, retrieval accuracy, failures and model usage.",
      "The architecture covers the whole path, from ingestion and vector search to agents and the deployed UI.",
    ],
  },
  {
    slug: "inspec-pro",
    name: "inspec.pro",
    industry: "Aerospace & Defense · AI Documentation",
    industryId: "aerospace",
    role: "Full-Stack Engineer",
    period: "2025", // CONFIRM — period not stated on the Toptal resume
    status: "Shipped", // CONFIRM — set to "Live in production" if it is publicly live
    accent: "amethyst",
    featured: false,
    links: [{ label: "Live site", url: "https://inspec.pro/", kind: "live" }],
    tagline: "RAG chatbot over aerospace and military manuals, inside a multi-tab PDF reader.",
    summary:
      "An AI-enabled documentation platform for aerospace and military technical manuals: a multi-tab PDF viewer paired with a RAG chatbot that answers questions against the documents, backed by OpenAI embeddings in a Pinecone vector index.",
    overview:
      "Technical manuals in this domain are long, dense and the thing an engineer needs is three paragraphs deep in one of a dozen open documents. inspec.pro puts a RAG chatbot next to a multi-tab PDF reader so the answer and its source sit on the same screen. I built the Next.js front end and the retrieval layer — semantic search over embedded document chunks, with the viewer and the chat sharing one document context.",
    stack: [
      "Next.js 14", "TypeScript", "React", "Zustand", "Radix UI", "Supabase",
      "PostgreSQL", "Row-Level Security", "OpenAI Embeddings", "Pinecone", "RAG",
      "Google Tag Manager", "Vercel",
    ],
    keyFeatures: [
      "Multi-tab PDF viewer with drag-and-drop tab reordering, so several manuals stay open side by side.",
      "RAG chatbot answering against the loaded documents via semantic search over OpenAI embeddings in Pinecone.",
      "Supabase Postgres with row-level security governing document access.",
      "A CORS-safe PDF proxy so externally hosted documents render in-app without browser blocks.",
      "SEO shipped properly: sitemaps, structured data and GTM analytics.",
    ],
    technicalDetails: [
      "Document chunks are embedded with OpenAI and indexed in Pinecone, so retrieval is semantic rather than keyword — the usual failure mode for manuals full of part numbers and near-identical headings.",
      "Webpack bundle splitting keeps the PDF rendering path from blocking first load of the chat surface.",
      "Zustand holds viewer and tab state so the chat and the reader share one document context without prop-drilling through the viewer tree.",
    ],
  },
  {
    slug: "relay-automotive",
    name: "Relay Automotive",
    industry: "Automotive · Dealer SaaS",
    industryId: "automotive",
    role: "Senior Software Engineer",
    period: "2024 — Present",
    status: "Live in production",
    accent: "diamond",
    featured: true,
    client: "Relay Automotive",
    links: [
      { label: "Website", url: "https://relayautomotive.com/", kind: "live" },
      { label: "Dashboard", url: "https://app.relayautomotive.com/", kind: "live" },
      { label: "App Store", url: "https://apps.apple.com/pk/app/relay-automotive/id6469011236", kind: "appstore" },
    ],
    tagline: "Production SaaS that real US car dealerships run their day on.",
    summary:
      "A multi-tenant platform pairing Dealership Production Management (DPM) with StaffMaster scheduling — live at US dealerships including Don McGill Toyota, Cardenas Enterprises and Sewell Mercedes-Benz.",
    overview:
      "Relay is the system a dealership's floor actually runs on. As the technical lead on the project, I own the backend architecture, lead a team of 4, and build both the React/Vite web client and the Expo mobile app against a shared API contract. The product spans two surfaces — DPM for F&I deal flow and production reporting, and StaffMaster for employee scheduling — unified under one multi-tenant SaaS that plugs directly into each dealer's existing DMS. Every dealership is a tenant with its own data, roles and DMS provider, all served from one codebase.",
    stack: [
      "TypeScript", "NestJS 11", "Prisma ORM", "PostgreSQL", "Redis (ElastiCache)", "BullMQ",
      "Pusher (real-time)", "Reynolds DMS", "Fortellis", "CDK Global", "RouteOne", "Stripe",
      "Persona (KYC)", "CometChat", "Firebase Admin", "React 19", "Vite", "TanStack Router",
      "TanStack Query", "Zustand", "MUI", "Recharts", "FullCalendar", "React Native", "Expo",
      "EAS", "NativeWind", "AWS ECS Fargate", "S3", "CloudFront", "SES", "Docker",
      "Bitbucket Pipelines", "JWT + TOTP MFA",
    ],
    metrics: [
      { value: "3+", label: "dealerships live in prod" },
      { value: "230+", label: "database migrations" },
      { value: "~761", label: "backend source files" },
      { value: "9", label: "role-based dashboards" },
    ],
    problem:
      "Dealerships run F&I deal flow, production reporting and staff scheduling across siloed, dated DMS tooling. Relay set out to unify all of it into one real-time, multi-tenant SaaS that integrates directly with the dealer's existing DMS — without each new dealership or feature destabilising the others.",
    solution: [
      "Owned the backend architecture end-to-end and built the React/Vite web client and the Expo mobile app against a shared API contract.",
      "Modelled the full deal lifecycle (Quote → Sold → Finance Complete → Finalized) plus a complete scheduling domain — shifts, swaps, vacations, blackouts and auto-scheduling.",
      "Designed a DMS abstraction so Reynolds (SOAP/BOD) and Fortellis (REST) plug in behind the same ports, selected per-dealership at runtime.",
      "Shipped role-specific dashboards for 9 dealership roles, each with tailored data access and real-time updates.",
    ],
    results: [
      "Live in production across multiple dealerships on different DMS providers.",
      "Two coordinated deploys per month (staging → main) with Jest + E2E coverage and Bitbucket CI/CD.",
      "Web migrated to S3 + CloudFront; backend on ECS Fargate behind an ALB.",
    ],
    keyFeatures: [
      "StaffMaster auto-scheduling engine (rotation / fixed / bi-weekly / mixed) with fairness-aware shift distribution, recurring-event expansion and swap broadcasting.",
      "DMS integrations across Reynolds, Fortellis and CDK Global, plus RouteOne credit-application webhooks — inbound BOD ingestion, deal search and credit decisions.",
      "Admin 'View as employee' impersonation with audit stamping.",
      "Expo mobile app shipped to TestFlight + Android, feature-parity with web, with geofencing and biometric auth.",
    ],
    technicalDetails: [
      "Clean architecture: adapters → application → domain ← infrastructure, with ~761 typed source files and a 2,300-line Prisma schema.",
      "Multi-tenancy enforced per-handler via dealershipId on every write path.",
      "DMS integration via ports (IDmsDealFetcher / IDmsDealSyncer) resolved at runtime by a DmsResolverService — Reynolds BOD webhooks gzip-batched to S3, Fortellis and CDK Global over REST, and RouteOne credit-application webhooks.",
      "BullMQ workers in a separate worker process handle high-volume inbound deal processing with retries, backoff and idempotency hashes.",
      "Pusher channels (DASHBOARD_UPDATE, DEAL_CHANGE, VACATION_BALANCE_UPDATE) drive live dashboards across web + mobile.",
      "JWT auth with TOTP / email-OTP MFA, role guards, dealership-scope guards, and admin impersonation stamped with full audit trails.",
    ],
    lessons: [
      "Per-handler tenant scoping beats a single global middleware: explicit dealershipId checks at each boundary made the multi-tenant rules auditable and prevented silent data bleed.",
      "Hiding DMS quirks behind ports paid off — onboarding a Fortellis dealership after building for Reynolds became a config change, not a rewrite.",
      "Moving high-volume inbound deal processing into BullMQ workers with idempotency hashes was the difference between a system that kept up and one that fell over under burst load.",
    ],
  },
  {
    slug: "people-fleet",
    name: "People Fleet",
    industry: "Automotive Marketplace · Payments",
    industryId: "automotive",
    role: "Sole Full-Stack Engineer · Toptal",
    period: "2026 — Present",
    status: "Active development",
    toptal: true,
    accent: "emerald",
    featured: true,
    client: "People Fleet",
    links: [{ label: "Website", url: "https://peoplefleet.co/", kind: "live" }],
    tagline:
      "Two-sided car marketplace with $500 escrowed deposits — built solo across 39 tables and 20 Edge Functions.",
    summary:
      "A two-sided marketplace connecting car buyers with dealerships through \"blocks\" of five vehicles at fleet-level discounts. Buyers lock a vehicle with a $500 deposit held across an 8-day sale-and-dispute window; on completion $400 transfers to the dealership and $100 is retained. I am the only engineer on it — schema, payments, privacy model, OCR pipeline, notifications, admin tooling and deploy.",
    overview:
      "People Fleet is a Maricopa County marketplace built on Next.js 16 and Supabase, and I build all of it: the 39-table Postgres schema and its 180 migrations, every row-level-security policy, the Stripe Connect money flow, the document-fraud pipeline, the four notification channels and the admin console. The founder is non-technical, so I own the engineering decisions as well as the execution — which means the interesting work isn't the CRUD, it's getting money movement, disclosure rules and race conditions right the first time on a platform where a wrong answer costs a real buyer $500.",
    stack: [
      "TypeScript", "Next.js 16.2", "React 19.2", "Server Components", "Tailwind CSS v4",
      "Supabase (Postgres 17)", "Supabase Auth", "Row-Level Security", "Supabase Edge Functions (Deno)",
      "Stripe Connect", "Google Document AI", "Resend", "OneSignal", "Twilio", "pdf-lib",
      "React Hook Form", "Zod v4", "TanStack Query 5", "pgTAP", "Vitest", "Playwright", "Vercel",
    ],
    metrics: [
      { value: "39", label: "tables · 180 migrations" },
      { value: "2,651", label: "pgTAP assertions on RLS" },
      { value: "20", label: "Edge Functions · built solo" },
    ],
    problem:
      "The business model puts real money in escrow between two parties who are deliberately kept anonymous from each other. A $500 deposit has to be held through a 72-hour sale window plus a 5-day dispute window — 8 days, which is longer than Stripe's 7-day manual-capture cap, so the obvious implementation is simply unavailable. On top of that, a buyer's pre-approval letter, a dealer's identity and a buyer's account credit each become visible to a different party at a different moment, and getting any one of those gates wrong is a privacy incident rather than a bug. And it all had to be built by one engineer at production quality, not prototype quality.",
    solution: [
      "Implemented the deposit with separate charges and transfers rather than manual capture: the lock fee is captured to the platform balance immediately, then released as a $400 transfer once the sale completes and the dispute window closes — so the 8-day hold stops being a Stripe limitation.",
      "Made row-level security the actual authorization boundary — default-deny on every public table, explicit revoke-then-grant per role, and a pgTAP test behind every single policy, so disclosure rules are enforced by the database rather than remembered by a route handler.",
      "Encoded the disclosure timeline directly in RLS: a buyer's pre-approval letter unlocks to a dealership only once the block is closed AND that buyer locked a vehicle there, buyer identity stays at first-name-plus-initial until block close, and dealer identity stays anonymous until a lock.",
      "Enforced scarcity atomically in Postgres instead of in application code — the founding-member tier is claimed through a service-role-only function that hard-fails on the 21st attempt, so a burst of concurrent signups cannot oversell 20 slots.",
      "Pushed every payment operation server-side into Edge Functions with idempotency keys on each Stripe call, leaving the browser to mount Stripe Elements and nothing else.",
      "Built a Google Document AI pipeline that reads buyer financing documents for fraud signals and routes anything of uncertain confidence to an admin review queue by default, treating a confident auto-decision as the narrow exception.",
    ],
    results: [
      "39 tables across 180 migrations, every one of them RLS-covered and asserted by 2,651 pgTAP assertions across 144 test files.",
      "742 Vitest cases across 79 suites, concentrated on concurrency and payment edge cases, plus Playwright flows over the dealer journey.",
      "20 Supabase Edge Functions covering payments, refunds, transfer release, OCR, VIN decode, SMS and scheduled window-expiry work.",
      "58 route pages and 35 server-action modules shipped solo across buyer, dealership and admin surfaces, at roughly 480 commits.",
    ],
    keyFeatures: [
      "Blocks of exactly five vehicles at fleet discounts, with a 3–7 day configurable duration and a server-set expiry — block size and quota live in config, never hardcoded.",
      "$500 vehicle lock with full refund on fall-through, no-show or an upheld dispute, and optional conversion to account credit in whole-$500 increments.",
      "Stripe Connect Express dealer onboarding via Account Links, plus subscription tiers with a past-due grace period and a suspended state that pulls live blocks from buyer view.",
      "Founding-member tier for the first 20 dealerships at a rate locked for the life of the account, anchored on payment clearing.",
      "Document OCR fraud-checking on buyer financing paperwork with an admin routing queue.",
      "Four notification channels — email, push, SMS and in-app — where the message says something happened and the sensitive content stays behind login.",
      "Admin console for disputes, refunds, dealership verification and the document review queue.",
    ],
    technicalDetails: [
      "Two Supabase clients with a hard boundary: an anon-key client carrying the user's JWT for everything, and a server-only service-role client whose every call site is enumerated in a reviewed inventory — importing it anywhere else is a review flag.",
      "The transaction audit log is immutable by construction: UPDATE and DELETE are revoked at role level, so history cannot be rewritten even by a bug.",
      "Dealer EIN is encrypted at rest with pgp_sym_encrypt into bytea and the UI is only ever given the last four digits.",
      "Storage is split by sensitivity — a public bucket for vehicle photos and window stickers, a private bucket for buyer financial documents.",
      "Every SECURITY DEFINER function pins an empty search_path, closing the standard Postgres privilege-escalation path.",
      "Scheduled Edge Functions drive the time-based state machine — dispute-window warnings, transfer release eligibility, refund processing, credit expiry and past-due-to-suspended subscription transitions.",
      "All money math and all business thresholds come from a platform_config table, so the founder can change a window or a quota without a deploy.",
      "Every user-facing date formatter pins America/Phoenix, because a marketplace scoped to Arizona cannot inherit the viewer's timezone on a deposit deadline.",
    ],
    lessons: [
      "A payment-provider limit is a design input, not a blocker. The 8-day hold exceeding Stripe's manual-capture cap forced separate charges and transfers early — and that turned out to be the cleaner model for refunds and partial release anyway.",
      "Putting disclosure rules in RLS instead of in route handlers was the single highest-leverage decision. Privacy became a property of the data, testable by pgTAP, rather than a convention every new query had to remember.",
      "Concurrency belongs in the database. Enforcing the 20-slot founding tier in application code would have been correct in testing and wrong under a launch-day burst; a single atomic function made the race impossible.",
      "Enumerating every service-role call site in a document that review actually checks kept the privileged client from quietly becoming the default escape hatch — which is how most RLS-protected codebases end up unprotected.",
    ],
  },
  {
    slug: "crane-guys-platform",
    name: "The Crane Guys Platform",
    industry: "Construction · Heavy Equipment",
    industryId: "construction",
    role: "Technical Lead & Architect",
    period: "2026 — Present",
    status: "Active development",
    accent: "gold",
    featured: true,
    client: "The Crane Guys",
    links: [{ label: "Portal", url: "https://portal.craneguys.com/login", kind: "live" }],
    tagline:
      "Enterprise quote-to-cash platform for crane operations — 131-model domain across API, web and mobile.",
    summary:
      "An enterprise operations platform for a crane and lifting company, spanning quoting, permits, fleet assets, job planning, union payroll and field crews. Three applications — NestJS API, Next.js web, Expo mobile — share one typed monorepo and a 131-model domain. I lead the architecture, the engineering standards and the AI-driven delivery process for a team of 8 engineers.",
    overview:
      "The Crane Guys runs cranes, operators and permits across job sites, and the business had outgrown spreadsheets and disconnected tools. The platform covers the full commercial lifecycle: a quotation with revisions, approval chains and customer e-signature becomes a project, which draws permits, purchase orders and fleet assets, gets planned into jobs and sub-jobs with loadouts, and is allocated daily to crews who work it from a phone. My role is technical lead and architect across 8 engineers — I own the layering rules, the domain and identifier conventions, the notification architecture, the delivery process and the review bar, rather than the day-to-day feature commits.",
    stack: [
      "NestJS 11", "TypeScript", "Prisma 7", "PostgreSQL", "pnpm workspaces", "Next.js 16",
      "React 19", "TanStack Query", "React Aria Components", "Tailwind CSS v4", "Expo 54",
      "React Native 0.81", "Socket.IO", "Firebase Cloud Messaging", "AWS SES", "Amazon SNS",
      "AWS S3", "AWS ECS + ECR + ALB", "Docker", "GitHub Actions", "CodeQL", "Snyk",
      "Bugsnag", "New Relic", "Swagger",
    ],
    metrics: [
      { value: "131", label: "domain models" },
      { value: "80+", label: "API modules · 470+ test files" },
      { value: "8", label: "engineers led" },
    ],
    problem:
      "Crane work is unusually stateful: a single job ties together a signed quote, a permit with time-of-day restrictions, a specific crane with capacity limits, certified operators, a yard, a vendor asset and a purchase order — and any one of them can change the day before the lift. A CRUD app over that domain becomes unmaintainable fast, and three client applications built by eight different engineers will drift apart within weeks unless the boundaries are set and enforced up front.",
    solution: [
      "Set a four-layer clean architecture the whole team codes to — presentation (controllers/DTOs) → use case (business logic) → repository (data access) → Prisma — so business rules never leak into controllers or ORM calls.",
      "Made the monorepo the contract: a shared package holds the enums, types and constants that API, web and mobile all import, so a domain change breaks the build rather than silently diverging across three apps.",
      "Standardised on human-readable canonical IDs as actual primary keys (CUST-12345, QUOT-12345, YARD-12345) end to end — schema, route params, DTOs and UI routes — instead of layering a UUID underneath a business code.",
      "Designed a catalog-driven notification architecture with a single entry point, so adding a notification is a catalog entry and one call rather than new plumbing per feature.",
      "Enforced tenant isolation structurally through a tenant-context interceptor and tenant-scoped tables, rather than trusting each query to remember the filter.",
      "Designed AI-DLC, an AI development lifecycle the whole team works through — five specialised agents reading a 300+ document project vault, so decomposition, execution, verification and process correction all happen against written project truth instead of tribal memory.",
    ],
    results: [
      "A 131-model domain serving 80+ API modules, 22 web sections and a field mobile app from one shared type system, with 470+ test files behind it.",
      "New notification types ship as a catalog entry plus one call site, across in-app, push, email and SMS, with per-channel delivery tracking.",
      "An offline-first sync engine that lets a field crew complete a 14-step job ticket with no signal and reconcile cleanly when the phone reconnects.",
      "Security scanning wired into CI as a gate — CodeQL and Snyk run alongside the deploy pipeline, not as an afterthought.",
      "Onboarding is a documented path: the architecture overview, identifier conventions and atomic design system are written down, so a new engineer learns the rules from the repo rather than from review comments.",
    ],
    keyFeatures: [
      "Quotations with revisions, approval requests, loss-reason tracking, attachments and customer e-signature with a full signature activity trail.",
      "Fleet asset management — units with capacity, registration, buy/sell history and photo-backed meter readings.",
      "Permits and agency time restrictions modelled as first-class entities, because a lift that violates a window is a compliance event.",
      "Job planning down to sub-jobs and loadouts, with resource, tool and asset allocation and a daily allocation system for crew dispatch.",
      "Employee records carrying craft codes, union codes, workers-comp codes and certifications, with leave requests, emergency contacts and union payroll integration.",
      "Four-channel notifications — in-app over Socket.IO, push via FCM, email via SES, SMS and OTP via SNS — with Postgres as the canonical inbox.",
    ],
    technicalDetails: [
      "Every one of the 80+ API modules is sliced the same way top to bottom — presentation, use case, repository — so the layer count tracks the module count by construction rather than by review.",
      "Auth is split across dedicated guards — access token, refresh token, roles, permissions and throttler — so authorization is declarative at the route.",
      "Notifications treat Postgres as the source of truth and FCM, SES and SNS as delivery pipes, with a deliveries table recording per-channel outcome.",
      "The web app is Next.js 16 App Router with route groups separating public, auth, protected and admin surfaces, built on React Aria Components so keyboard and screen-reader behaviour is inherited rather than retrofitted.",
      "Mobile is Expo 54 with expo-router, secure-store credentials, location and push notifications, sharing query logic and types with web — plus an offline queue that persists a partially completed field ticket and replays it on reconnect.",
      "Infrastructure is scripted, not clicked: shell scripts provision VPC, ALB, ECS cluster, ECR repos, IAM roles and Secrets Manager entries, with matching teardown and preflight checks.",
      "Observability is dual — Bugsnag for errors and New Relic for performance — on both API and browser.",
    ],
    lessons: [
      "Leading is mostly deciding things once and writing them down. The identifier convention took an afternoon to settle and saved a recurring argument in every code review after it.",
      "Shared types are the cheapest coordination mechanism a multi-app team has. Putting the enums in a workspace package turned a whole class of cross-app drift into compile errors.",
      "Architecture only holds if it is convenient. The notification catalog got adopted because adding a notification through it is genuinely faster than writing the plumbing by hand.",
      "A documented layering rule is worth more than a clever abstraction — engineers who have never met can extend the same domain safely when the boundaries are explicit.",
      "AI agents are only as good as the written truth you point them at. The 300+ document vault is what made a five-agent delivery loop produce consistent work across eight engineers instead of eight plausible-looking variants.",
    ],
  },
  {
    slug: "custom-eagle-boxes",
    name: "Custom Eagle Boxes",
    industry: "E-commerce · Custom Packaging",
    industryId: "ecommerce",
    role: "Senior Software Engineer",
    period: "2026",
    status: "Live in production",
    accent: "emerald",
    featured: true,
    client: "Custom Eagle Boxes",
    links: [{ label: "Live site", url: "https://customeagleboxes.com/", kind: "live" }],
    tagline:
      "418-product packaging storefront — 944 static pages, quote-first funnel, 99–100 Lighthouse.",
    summary:
      "A production custom-packaging storefront built solo, end to end: a 418-product catalog across 59 categories, prerendered into 944 static pages, with a quote-first funnel, Supabase auth and a Zod-typed data layer behind a swappable repository interface.",
    overview:
      "Custom Eagle Boxes sells fully custom printed packaging — mailer and rigid boxes, retail cartons, mylar bags, labels. I built the entire site alone: architecture, design system, data layer, every page, auth, SEO, performance, tests and the deploy pipeline. The hard part was never any single feature; it was making a catalog of this size feel instant on a mobile connection while keeping the whole thing typed, tested and re-skinnable from one config file.",
    stack: [
      "Next.js 16", "React 19", "React Server Components", "TypeScript (strict)", "Tailwind CSS v4",
      "shadcn/ui", "Radix UI", "Zod v4", "Zustand", "React Hook Form", "Supabase Auth",
      "PostgreSQL", "Row-Level Security", "Cloudinary", "next/og", "Vitest",
      "React Testing Library", "Playwright", "ESLint + jsx-a11y", "GitHub Actions", "Netlify", "pnpm",
    ],
    metrics: [
      { value: "418", label: "products · 59 categories" },
      { value: "944", label: "static pages prerendered" },
      { value: "99–100", label: "Lighthouse performance" },
    ],
    problem:
      "The first build was correct but slow in exactly the way catalog sites are: shop, category and search read searchParams so they server-rendered on every request (4–6s on a cold Netlify function, up to 8.5s for search), product imagery weighed ~4 MB a page, and Next's default link prefetching quietly fired dozens of heavy RSC fetches on menu hover. Mobile LCP measured 16.2s while FCP was 1.2s — the hero was being starved by the site's own background requests.",
    solution: [
      "Moved filtering, sorting and pagination into client components reading the URL, so /shop and /search render statically and all 59 categories prerender as SSG — served from the CDN with no cold start.",
      "Served product imagery through a custom Cloudinary loader (q_auto:eco, capped width, AVIF/WebP), cutting a product navigation from ~4.1 MB / 7.3s to ~68 KB / 0.37s.",
      "Turned off prefetch on product cards, mega-menu links and header icons, and trimmed the archive payload so pages stopped shipping fields the cards never render.",
      "Gave the first hero image priority and responsive sizes so it becomes the LCP element instead of a lazy-loaded afterthought.",
      "Pivoted the whole storefront to quote-first on client feedback: no prices anywhere, cart became a quote request list, checkout redirects into the quote flow.",
    ],
    results: [
      "Lighthouse desktop 99–100 performance, 96–100 accessibility, 100 best practices, 100 SEO, with Core Web Vitals green (CLS 0.001–0.03, LCP under 1s, TBT 0ms).",
      "944 static pages building clean — every product, category and industry landing page prerendered.",
      "70 unit tests and 5 Playwright flows gating a CI pipeline that runs typecheck, lint, format, unit, build and e2e on every push.",
      "Live at customeagleboxes.com, shipped through several rounds of client feedback.",
    ],
    keyFeatures: [
      "418-product catalog across 59 categories, generated from 1,405 Cloudinary-hosted images and validated by Zod at load.",
      "Quote-first funnel: spec configurator (material, size, print colors, finishing) → quote request list → lean quote form.",
      "2D design studio — pick a box type, upload a logo, set text and colors, see a live preview.",
      "Six industry landing pages (cosmetics, food & beverage, retail, CBD, gifts, health) mapped onto the catalog taxonomy for vertical SEO.",
      "Real auth and account area on Supabase: email-confirmation signup, profile, addresses and orders, all behind row-level security.",
      "Wishlist, compare, search, blog, services, templates and full policy pages.",
    ],
    technicalDetails: [
      "Zod schemas are the single source of truth — every static type is z.infer'd from them, so runtime validation and compile-time types cannot drift.",
      "All reads go through a repository interface in src/server/, backed today by a local typed data source; a headless backend can drop in behind it without touching a UI component.",
      "A deterministic pricing engine (material × size × quantity tier × finishing) lives as a pure, exhaustively unit-tested module with no React and no I/O.",
      "Every process.env read passes through a Zod-validated env module; the app never touches process.env directly.",
      "SEO shipped as infrastructure: per-page metadata and canonicals, dynamic sitemap and robots, and JSON-LD for Organization, BreadcrumbList, FAQPage, Product and BlogPosting.",
      "Accessibility is a lint gate — jsx-a11y strict in CI, plus keyboard-navigable mega-menu and drawers, visible focus rings and prefers-reduced-motion support.",
      "Design tokens as CSS variables surfaced through the Tailwind v4 theme, so the whole site re-skins from one place.",
    ],
    lessons: [
      "The slowest thing on the site was the site prefetching itself. Next's default link prefetch is a feature until every category route embeds its products — then hovering a menu saturates the connection pool and starves the LCP image.",
      "Reaching for static rendering was worth more than any amount of server tuning: moving filter state into the URL let three dynamic routes become CDN-served pages and deleted the cold start entirely.",
      "Building the pricing engine as a pure module paid off when the client went quote-only — the storefront dropped prices without a rewrite, and the engine and its tests are still there for when pricing comes back.",
      "For a store with no order history yet, honesty renders better than filler: no seeded reviews, a 'New' chip instead of zero stars, and stat counters using true catalog numbers instead of invented ones.",
    ],
  },
  {
    slug: "brio-medical",
    name: "Brio Medical",
    industry: "Healthcare",
    industryId: "healthcare",
    role: "Full-Stack Engineer",
    period: "2024",
    status: "Shipped",
    accent: "redstone",
    featured: true,
    client: "Brio Medical",
    tagline: "Healthcare management platform for patient workflows, treatments and records.",
    summary:
      "A full-stack healthcare platform that streamlines patient workflows, treatment tracking and clinical operations — built on a domain-driven data model, contract-driven APIs and secure, role-aware data handling.",
    overview:
      "Brio Medical is a healthcare management platform for clinical operations. I worked across the stack — designing the relational data model, building the contract-driven REST API, and developing the interfaces clinical staff use day to day. The guiding constraint throughout was that this is sensitive medical data, so secure handling and predictable access weren't features bolted on at the end; they shaped the architecture from the very first table.",
    stack: [
      "TypeScript", "Node.js", "NestJS-style layered architecture", "Express", "PostgreSQL",
      "REST APIs", "class-validator / Zod", "Role-based access control", "JWT auth",
      "Pagination & filtering", "React", "Docker", "CI/CD",
    ],
    metrics: [
      { value: "DDM", label: "domain-driven data model" },
      { value: "RBAC", label: "role-based access" },
      { value: "Contract", label: "driven API layer" },
    ],
    problem:
      "Clinical operations need structured, reliable handling of sensitive data — patients, visits, treatments and records — with strict access control and no room for malformed input reaching persistence. The system had to be safe today and extensible toward billing, reporting and analytics tomorrow.",
    solution: [
      "Designed a modular full-stack architecture separating controllers, services and data layers.",
      "Modelled core healthcare entities (patients, visits, treatments, records) with strong relational integrity and lifecycle states.",
      "Established a contract-driven API layer with consistent request/response schemas for predictable frontend ↔ backend flow.",
      "Built the user-facing interfaces that present complex medical data clearly for non-technical operational staff.",
    ],
    results: [
      "A secure, extensible foundation for clinical operations with safe data exposure by design.",
      "Architecture ready to scale to multi-clinic support and analytics dashboards without breaking existing modules.",
    ],
    keyFeatures: [
      "End-to-end patient lifecycle workflows: onboarding → treatment tracking → record updates.",
      "Role-based access logic restricting operations by user role (admin, staff).",
      "Reusable service layers designed for future modules — billing, reporting, analytics.",
      "Dockerized with CI/CD for repeatable deploys.",
    ],
    technicalDetails: [
      "Layered NestJS-style backend: controllers → services → data access, with validation and sanitization layers guarding persistence.",
      "Relational data model covering patients, treatments, medical records and workflows with strong referential integrity.",
      "Scalable REST APIs with pagination, filtering and role-aware data access; payloads shaped to prevent over-fetching and data leaks.",
      "Defensive backend patterns for edge cases, invalid states and concurrent updates.",
    ],
    lessons: [
      "Designing the data model around lifecycle states up front made later workflow features — and the path to billing/reporting — additive rather than disruptive.",
      "Validation and sanitization at the service boundary, not the controller, kept malformed input from ever reaching persistence, which matters enormously with clinical records.",
      "Shaping API responses to expose only what each role needs avoided over-fetching and an entire class of accidental data-leak bugs.",
    ],
  },
  {
    slug: "polar-adventure",
    name: "Polar Adventure",
    industry: "Travel & Hospitality",
    industryId: "travel",
    role: "Full-Stack Engineer",
    period: "2025 — 2026",
    status: "Live in production",
    accent: "diamond",
    featured: false,
    links: [{ label: "Live site", url: "http://polaradventure.com/", kind: "live" }],
    tagline: "Expedition-cruise booking platform — Laravel API + Next.js storefront with visual CMS.",
    summary:
      "A two-part platform for booking polar expedition cruises: a Laravel 10 API managing a 38-model cruise/fare/booking domain, and a Next.js storefront with a Makeswift visual CMS, OAuth, multi-step booking and a private-fare club.",
    overview:
      "Polar Adventure is an expedition-cruise booking platform: a Laravel API over a deeply relational cruise/fare/booking domain, and a Next.js storefront with a Makeswift visual CMS. The tension to resolve was complexity versus editability — booking flows are intricate, yet marketing needed to change pages without a developer in the loop.",
    stack: [
      "PHP 8", "Laravel 10", "MySQL", "Laravel Sanctum + Passport", "Socialite (OAuth)",
      "Widgety", "Touramigo", "Zoho CRM", "Microsoft Graph (mail)", "Laravel Queues & Jobs", "DomPDF",
      "Intervention Image", "AWS S3", "Next.js 13", "React 18", "React Query", "Makeswift CMS",
      "Firebase", "Bootstrap 5", "Google Maps", "reCAPTCHA",
    ],
    metrics: [
      { value: "38", label: "Eloquent domain models" },
      { value: "108", label: "frontend components" },
      { value: "OAuth", label: "Google + Facebook" },
    ],
    problem:
      "Cruise inventory is deeply relational — ships, decks, cabins, public and private fare sets — and marketing needs to edit pages without a developer. The platform had to serve complex booking flows while staying CMS-editable.",
    solution: [
      "Built a classic Laravel MVC API with ~38 models and soft deletes across core entities.",
      "Integrated third-party cruise aggregators (Widgety, Touramigo) and Microsoft Graph mail.",
      "Used Makeswift on the Next.js frontend so non-technical staff edit pages visually.",
      "Implemented a multi-step booking wizard with fare comparison and PDF confirmations.",
    ],
    results: [
      "A production booking platform serving complex multi-cabin, multi-fare reservations.",
      "Marketing-editable content via Makeswift, removing developers from routine copy changes.",
    ],
    keyFeatures: [
      "Private fare club with password-gated access.",
      "CMS-managed marketing pages via Makeswift.",
      "OAuth + email verification auth flows.",
      "Automated daily/weekly database backups via custom Artisan commands.",
    ],
    technicalDetails: [
      "Dynamic public/private fare sets with per-cabin pricing and password-gated fare clubs.",
      "Laravel Jobs for async booking PDF generation and email delivery.",
      "Context API + React Query on the frontend for auth, currency and cruise caching.",
      "Soft deletes and rich Eloquent relationships across the 38-model domain.",
      "Polymorphic change-tracking over synced cruise data, so a field edited by hand survives the next aggregator sync instead of being overwritten by it.",
    ],
    lessons: [
      "Modelling public vs. private fare sets explicitly — rather than as flags on one table — kept gated-pricing logic clean as the rules grew.",
      "Pushing PDF generation and email into Laravel Jobs kept booking requests fast and resilient to third-party slowness.",
      "A visual CMS is a force multiplier for non-technical teams — but component boundaries have to be designed for it deliberately.",
    ],
  },
  {
    slug: "pnlsaver",
    name: "PNLSaver",
    industry: "Fintech · Algorithmic Trading",
    industryId: "fintech",
    role: "Creator",
    period: "2026",
    status: "Active development",
    accent: "gold",
    featured: false,
    tagline: "Automated Binance scalping engine with multi-timeframe signals and hard risk rules.",
    summary:
      "A crypto scalping platform: a NestJS engine that scans coins across multiple timeframes, executes Binance spot trades with OCO orders, and enforces strict capital rules — paired with a Next.js control dashboard.",
    overview:
      "PNLSaver is a personal product: an automated Binance scalping engine with a Next.js control dashboard. It scans markets continuously, only acts on high-quality setups, and enforces strict risk rules even when running unattended on a cron. The point was to remove emotion and latency from scalping while never breaking the risk budget.",
    stack: [
      "TypeScript", "NestJS 11", "Supabase", "PostgreSQL", "Binance API (binance-api-node)",
      "@nestjs/schedule (cron)", "Distributed locks", "OpenAI (trade validation)", "Winston",
      "Resend", "Next.js 15", "React 19", "Tailwind CSS",
    ],
    metrics: [
      { value: "1m–15m", label: "multi-timeframe scans" },
      { value: "3/day", label: "max trades (risk rule)" },
      { value: "OCO", label: "auto SL/TP orders" },
    ],
    problem:
      "Manual scalping is emotional and slow. The engine had to scan markets continuously, only trade high-quality setups, and never violate risk limits — even running unattended on a cron.",
    solution: [
      "Built a multi-timeframe signal engine (1m/3m/5m/15m) with spread, ATR, volume and ADX gating.",
      "Executed Binance spot trades with ATR-based stops and OCO orders at a default 1.6:1 reward-to-risk.",
      "Enforced capital rules by balance tier: max 3 trades/day, cooldown after a loss, fixed risk-per-trade, portfolio reserve.",
    ],
    results: [
      "An unattended cron auto-trader that scans, filters and executes within hard capital limits.",
      "Idempotent scan persistence and rejection tracking that make every decision auditable.",
    ],
    keyFeatures: [
      "Configuration-driven thresholds (signal strength, ATR gates, R:R) in one config module.",
      "Cron jobs for scan-and-trade, nightly reconciliation and email alerts via Resend.",
      "Rejection tracking with reason codes for every skipped setup.",
    ],
    technicalDetails: [
      "Distributed scan + execution locks prevent race conditions in the cron auto-trader.",
      "Encrypted API-key storage with safe decryption only at execution time.",
      "Multi-timeframe signal generation with idempotent scan persistence (unique per symbol/timeframe/candle).",
    ],
    lessons: [
      "Risk rules belong in code, not discipline — encoding max-trades, cooldowns and reserves removed the human failure mode entirely.",
      "Distributed scan/execution locks were essential the moment a cron job and a manual action could run concurrently.",
      "Encrypting API keys at rest and decrypting only at execution time kept a sensitive credential from sitting in plaintext.",
    ],
  },
  {
    slug: "git-ai-commit",
    name: "git-ai-commit",
    industry: "Developer Tools · Open Source",
    industryId: "devtools",
    role: "Creator & Maintainer",
    period: "2025",
    status: "Published",
    accent: "grass",
    featured: true,
    tagline: "Published npm CLI that writes Conventional Commits from your staged diff with AI.",
    summary:
      "An open-source CLI that turns staged git changes into clean Conventional Commit messages using OpenAI — published to npm with full CI/CD, multi-language support and usage analytics.",
    overview:
      "git-ai-commit is an open-source CLI I built, published and use daily. It reads your staged diff and proposes a Conventional Commit message. The design goal was zero friction: fast, scriptable, and never wresting control away from the developer — it suggests, you decide.",
    stack: [
      "TypeScript", "Node.js", "Commander", "OpenAI (GPT-4o)", "simple-git", "cosmiconfig",
      "clipboardy", "Winston", "Jest", "GitHub Actions", "standard-version", "npm + GitHub Packages",
    ],
    links: [
      { label: "npm", url: "https://www.npmjs.com/package/@syedharis14/git-ai-commit", kind: "npm" },
    ],
    metrics: [
      { value: "npm", label: "@syedharis14/git-ai-commit" },
      { value: "CI/CD", label: "auto-release pipeline" },
      { value: "8+", label: "languages supported" },
    ],
    problem:
      "Writing good commit messages is tedious, so people don't. A fast CLI that reads the diff and proposes a Conventional Commit removes the friction without taking control away from the developer.",
    solution: [
      "Built a Commander CLI with `generate` and `stats` commands.",
      "Fetched the staged diff, sent it to OpenAI with a Conventional Commits system prompt, then offered auto-commit or clipboard copy.",
      "Added multi-language output (en, es, fr, ur, ar, …) and local usage analytics.",
    ],
    results: [
      "Published to npm and installable; dogfooded across my own projects (the git-ai-commit.log files in my repos are it, in use).",
      "Automated release pipeline publishing to npm + GitHub Packages on every tagged version.",
    ],
    keyFeatures: [
      "Generates conventional commit messages from staged changes.",
      "Flags for --auto-commit, --copy and --lang.",
      "Usage analytics via a `stats` command.",
    ],
    technicalDetails: [
      "cosmiconfig-based configuration (.git-ai-commitrc) with sensible defaults.",
      "GitHub Actions pipeline auto-releases to npm + GitHub Packages with standard-version changelogs.",
      "Jest test suite around diff handling and message generation.",
    ],
    lessons: [
      "Shipping and maintaining a published package — semver, changelogs, CI release — is a different discipline from writing app code, and a valuable one.",
      "A tight, single-purpose CLI with good defaults beats a configurable one nobody learns; cosmiconfig made config optional, not mandatory.",
      "Keeping the human in the loop — suggest, don't auto-commit by default — made people actually trust and adopt it.",
    ],
  },
  {
    slug: "paws-for-all",
    name: "Paws For All",
    industry: "Social · Dog-Walking Community",
    industryId: "social",
    role: "Senior Software Engineer",
    period: "2024",
    status: "Prototype", // UI-only build: mock data, no backend
    accent: "gold",
    featured: false,
    client: "via The Hexaa",
    tagline: "Social discovery app prototype that gets dog owners walking together.",
    summary:
      "A React Native (Expo) front-end prototype for a dog-walking community: create a profile for yourself and your dog, find walks nearby, join or invite friends, and chat. It is a UI build running on mock data, with no backend behind it.",
    overview:
      "Paws For All is a social discovery app built around a wellbeing idea: getting people outside and walking their dogs together reduces loneliness. I built most of the app while at The Hexaa. The prototype covers the whole journey across 28 screens — onboarding, dog profiles, discovery filters, walk planning, requests, messaging and post-walk feedback — so the product could be clicked through on a device before any backend was built.",
    stack: [
      "TypeScript", "React Native 0.74", "Expo 51", "Expo Router", "NativeWind", "React Native Maps",
      "React Native Calendars", "AsyncStorage", "EAS",
    ],
    metrics: [
      { value: "28", label: "app screens" },
      { value: "5", label: "main tabs" },
      { value: "iOS + Android", label: "one Expo codebase" },
    ],
    problem:
      "Meeting strangers through an app raises questions of trust and relevance: who is this person, are they nearby, and do we have anything in common? The flow had to answer those before asking anyone to turn up for a walk.",
    solution: [
      "A multi-step sign-up covering personal details, dog profile, and photo-ID and OTP verification screens.",
      "A discovery filter drawer for distance, age group, shared interests and a women-only option.",
      "A request-and-invite flow, so walks can be open to a group or limited to friends.",
      "A start, walk, end and feedback flow that closes with how the person feels after the walk.",
    ],
    results: [
      "A click-through prototype covering the end-to-end journey, with an Android build produced from it.",
    ],
    keyFeatures: [
      "Human and dog profiles, with breed, age and temperament.",
      "Walk planning with a map, reminders, and group and same-sex walk options.",
      "Week and month schedule views.",
      "Chat screens with quick-reply suggestions, group lists and a call screen.",
      "Requests, notifications and referral-code screens.",
    ],
    technicalDetails: [
      "File-based routing with Expo Router, using route groups to separate auth, tabs, messaging and feedback.",
      "NativeWind utility classes over a custom colour and type theme.",
      "Google Maps through react-native-maps in a reusable map component.",
      "Screens render from local mock data; matching, messaging and verification are interface only.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
