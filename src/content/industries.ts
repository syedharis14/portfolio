import type { Industry } from "./types";

/**
 * Industry verticals — the "biomes" of the hybrid Minecraft theme.
 * Each maps to one or more case studies, so the work section can be
 * browsed by the niche a client cares about.
 */
export const industries: Industry[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    biome: "Clinical Plains",
    blurb:
      "Patient workflows, treatment tracking and medical records with secure, role-aware data handling.",
    accent: "redstone",
    icon: "heart-pulse",
    projectSlugs: ["brio-medical"],
  },
  {
    id: "automotive",
    name: "Automotive & Dealer SaaS",
    biome: "Iron Foundry",
    blurb:
      "Multi-tenant dealership platforms and two-sided vehicle marketplaces — F&I deal flow, staff scheduling, escrowed deposits and live DMS integrations.",
    accent: "diamond",
    icon: "car",
    projectSlugs: ["relay-automotive", "people-fleet"],
  },
  {
    id: "fitness",
    name: "Health & Fitness",
    biome: "Verdant Hills",
    blurb:
      "AI-personalized training & nutrition, HealthKit / Health Connect sync, and subscription billing.",
    accent: "grass",
    icon: "dumbbell",
    projectSlugs: ["fittish"],
  },
  {
    id: "fintech",
    name: "Fintech & Trading",
    biome: "Gold Reserves",
    blurb:
      "AI agents for supplier payment-term negotiation, plus algorithmic trading engines built with hard risk rules and encrypted-by-default handling.",
    accent: "gold",
    icon: "landmark",
    projectSlugs: ["calculum", "pnlsaver"],
  },
  {
    id: "proptech",
    name: "PropTech & Real Estate",
    biome: "Survey Highlands",
    blurb:
      "AI property appraisal with RAG + vision, generating compliant valuation narratives from documents.",
    accent: "amethyst",
    icon: "building-2",
    projectSlugs: ["crossroads"],
  },
  {
    id: "travel",
    name: "Travel & Hospitality",
    biome: "Frozen Peaks",
    blurb:
      "Expedition-cruise booking platforms with fare engines, OAuth, and visual CMS-driven content.",
    accent: "diamond",
    icon: "ship",
    projectSlugs: ["polar-adventure"],
  },
  {
    id: "construction",
    name: "Construction & Heavy Equipment",
    biome: "Quarry Works",
    blurb:
      "Quote-to-cash for crane and lifting operations across web and mobile, and an enterprise AI knowledge platform for solar construction.",
    accent: "gold",
    icon: "hard-hat",
    projectSlugs: ["powerray", "crane-guys-platform"],
  },
  {
    id: "ecommerce",
    name: "E-commerce & Packaging",
    biome: "Trading Hall",
    blurb:
      "Catalog-scale storefronts with quote-first funnels, static-rendered product pages and SEO built in from the schema up.",
    accent: "emerald",
    icon: "boxes",
    projectSlugs: ["custom-eagle-boxes"],
  },
  {
    id: "aerospace",
    name: "Aerospace & Defense",
    biome: "Hangar Deck",
    blurb:
      "AI-assisted technical documentation — semantic search and RAG chat over controlled aerospace and military manuals.",
    accent: "amethyst",
    icon: "plane",
    projectSlugs: ["inspec-pro"],
  },
  {
    id: "social",
    name: "Social & Community",
    biome: "Village Green",
    blurb:
      "A social discovery app prototype for dog owners — profiles, nearby walks, interest filters, invites and chat screens.",
    accent: "gold",
    icon: "paw-print",
    projectSlugs: ["paws-for-all"],
  },
  {
    id: "devtools",
    name: "Developer Tools & OSS",
    biome: "Crafting Table",
    blurb:
      "Open-source work you can read and run: a Python LangGraph agent with a measured evaluation, and a CLI published to npm.",
    accent: "grass",
    icon: "terminal",
    projectSlugs: ["langgraph-policy-agent", "git-ai-commit"],
  },
];
