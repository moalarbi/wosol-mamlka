/**
 * WOSOL · MAMLKA — Fast-Track Plan content.
 * Source: Wosol_Mamlka_TimeLine.pdf
 * RULE: All copy below is reproduced VERBATIM from the source PDF.
 *       No additions, no rewrites, no inferred narrative.
 */

export type Flow = "Front desk" | "Mobile (Mamlka)";

// ────────────────────────────────────────────────────────────
// PDF · PAGE 1 — Cover
// ────────────────────────────────────────────────────────────
export const COVER = {
  eyebrow: "WOSOL · MAMLKA · FAST-TRACK PLAN",
  title: "6-Week Timeline",
  subtitle: "Front desk flow  +  Mobile flow",
  tagline: "Built in parallel · Feature-driven plan · Management presentation",
};

export const HEADLINE_STATS = [
  { value: "2", label: "FLOWS" },
  { value: "6", label: "WEEKS" },
  { value: "17", label: "FEATURES" },
  { value: "5", label: "MILESTONES" },
];

// ────────────────────────────────────────────────────────────
// PDF · PAGE 2 — Executive summary table
// ────────────────────────────────────────────────────────────
export const EXEC_SUMMARY = {
  title: "Executive summary",
  caption: "For management — what we will build, when, and the key risks.",
  rows: [
    {
      topic: "Scope",
      detail: "Two parallel flows: front desk order creation, and Mamlka mobile concierge.",
    },
    {
      topic: "Duration",
      detail: "6 weeks total — both flows run simultaneously with realistic pacing for quality.",
    },
    {
      topic: "Approach",
      detail: "Research & design in weeks 1–2. Build in weeks 3–4. Integration in week 5. QA & launch in week 6.",
    },
    {
      topic: "Key features",
      detail: "17 features across both flows — from Design through payment integration to device QA.",
    },
    {
      topic: "Risk",
      detail: "Moderate — extra buffer time absorbs integration surprises. Mitigation: weekly demos to catch issues early.",
    },
    {
      topic: "Outcome",
      detail: "End of week 6: both flows live in production, full QA signed off, monitoring in place, ready for management demo.",
    },
  ] as const,
};

// ────────────────────────────────────────────────────────────
// PDF · PAGES 3–4 — 6-week feature Gantt
// Also serves as the Front desk + Mobile feature catalogs (pages 6, 7)
// ────────────────────────────────────────────────────────────
export interface Feature {
  name: string;
  description: string;
  flow: Flow;
  startsWeek: number;
  durationWeeks: number;
}

export const FEATURES: Feature[] = [
  // FRONT DESK FLOW · 8 features
  {
    name: "Research & user flow",
    description: "Interview front desk staff, map every step of the journey",
    flow: "Front desk",
    startsWeek: 1,
    durationWeeks: 1,
  },
  {
    name: "design system",
    description: "Design every screen, finalize colors, components, typography",
    flow: "Front desk",
    startsWeek: 2,
    durationWeeks: 2,
  },
  {
    name: "Order creation",
    description: "Customer info, service selection, scheduling",
    flow: "Front desk",
    startsWeek: 3,
    durationWeeks: 2,
  },
  {
    name: "POS payment integration",
    description: "On-premise payment with card terminal + receipt",
    flow: "Front desk",
    startsWeek: 4,
    durationWeeks: 2,
  },
  {
    name: "SMS payment link",
    description: "Send payment link to customer phone, webhook on success",
    flow: "Front desk",
    startsWeek: 4,
    durationWeeks: 1,
  },
  {
    name: "Order confirmation & invoice",
    description: "Email invoice to customer, order confirmation flow",
    flow: "Front desk",
    startsWeek: 5,
    durationWeeks: 1,
  },
  {
    name: "Reporting dashboard",
    description: "Daily order totals, payment breakdown for managers",
    flow: "Front desk",
    startsWeek: 5,
    durationWeeks: 1,
  },
  {
    name: "End-to-end QA & launch",
    description: "Full testing, bug fixes, production deployment",
    flow: "Front desk",
    startsWeek: 6,
    durationWeeks: 1,
  },
  // MOBILE FLOW · 9 features
  {
    name: "Research & user flow",
    description: "Map the Mamlka concierge journey, define entry points",
    flow: "Mobile (Mamlka)",
    startsWeek: 1,
    durationWeeks: 1,
  },
  {
    name: "design system",
    description: "Design every screen for both iOS + Android sizes",
    flow: "Mobile (Mamlka)",
    startsWeek: 2,
    durationWeeks: 2,
  },
  {
    name: "Mamlka concierge entry",
    description: "Service selection screen inside the Mamlka app",
    flow: "Mobile (Mamlka)",
    startsWeek: 3,
    durationWeeks: 2,
  },
  {
    name: "Deep link to Wosol web",
    description: "Seamless redirect from app to web with auth context",
    flow: "Mobile (Mamlka)",
    startsWeek: 3,
    durationWeeks: 1,
  },
  {
    name: "Mobile authentication",
    description: "Phone + OTP auth, token refresh, session management",
    flow: "Mobile (Mamlka)",
    startsWeek: 3,
    durationWeeks: 2,
  },
  {
    name: "Push notifications",
    description: "Order updates, confirmations, status changes",
    flow: "Mobile (Mamlka)",
    startsWeek: 4,
    durationWeeks: 1,
  },
  {
    name: "UI polish & responsive",
    description: "Smooth animations, error states, all device sizes",
    flow: "Mobile (Mamlka)",
    startsWeek: 5,
    durationWeeks: 1,
  },
  {
    name: "Offline state handling",
    description: "Graceful behavior when connection drops mid-flow",
    flow: "Mobile (Mamlka)",
    startsWeek: 5,
    durationWeeks: 1,
  },
  {
    name: "Device QA (iOS + Android)",
    description: "Test on real devices, fix platform-specific issues",
    flow: "Mobile (Mamlka)",
    startsWeek: 6,
    durationWeeks: 1,
  },
];

// Week column accents (per the PDF's color-coded headers)
export const WEEK_ACCENTS: Record<number, "neutral" | "milestone-design" | "milestone-build" | "milestone-alpha" | "milestone-launch"> = {
  1: "neutral",
  2: "milestone-design",
  3: "neutral",
  4: "milestone-build",
  5: "milestone-alpha",
  6: "milestone-launch",
};

// ────────────────────────────────────────────────────────────
// PDF · PAGE 5 — Week-by-week breakdown
// ────────────────────────────────────────────────────────────
export interface WeekRow {
  week: number;
  theme: string;
  milestone: string | "—";
  frontDesk: string[];
  mobile: string[];
}

export const WEEK_BREAKDOWN: WeekRow[] = [
  {
    week: 1,
    theme: "Discovery & research",
    milestone: "—",
    frontDesk: [
      "Interview front desk staff",
      "Map current workflow",
      "User flow defined",
    ],
    mobile: [
      "Map Mamlka concierge journey",
      "Define entry points",
      "User flow defined",
    ],
  },
  {
    week: 2,
    theme: "Design",
    milestone: "★ Design handoff",
    frontDesk: [
      "Design system finalized",
      "Prototype ready",
    ],
    mobile: [
      "All Design complete (iOS + Android)",
      "Design system finalized",
      "Prototype ready",
    ],
  },
  {
    week: 3,
    theme: "Core build kickoff",
    milestone: "—",
    frontDesk: [
      "Order creation feature begins",
    ],
    mobile: [
      "Mamlka concierge entry begins",
      "Deep link to Wosol web",
    ],
  },
  {
    week: 4,
    theme: "Payment & integration",
    milestone: "★ Build mid-point",
    frontDesk: [
      "POS payment integration",
      "SMS payment link",
      "Order creation completes",
    ],
    mobile: [
      "Push notifications",
      "Mobile authentication completes",
    ],
  },
  {
    week: 5,
    theme: "Polish & complete features",
    milestone: "★ Alpha build",
    frontDesk: [
      "Order confirmation & invoice",
      "Reporting dashboard",
    ],
    mobile: [
      "UI polish & responsive",
      "Offline state handling",
    ],
  },
  {
    week: 6,
    theme: "QA, launch & demo",
    milestone: "★ Beta + Launch",
    frontDesk: [
      "End-to-end QA",
      "Bug fixes",
      "Production deployment",
      "Staff training",
    ],
    mobile: [
      "Device QA on iOS + Android",
      "Bug fixes",
      "Production deployment",
    ],
  },
];

// ────────────────────────────────────────────────────────────
// PDF · PAGE 8 — Key milestones (5 delivery gates)
// ────────────────────────────────────────────────────────────
export interface Milestone {
  id: number;
  name: string;
  when: string;
  delivers: string[];
}

export const MILESTONES: Milestone[] = [
  {
    id: 1,
    name: "Design handoff",
    when: "End of week 2",
    delivers: [
      "Design system tokens ready",
      "Prototypes complete",
      "Build can start with no blockers",
    ],
  },
  {
    id: 2,
    name: "Build mid-point",
    when: "End of week 4",
    delivers: [
      "Front desk order creation working",
      "Mamlka concierge entry live",
      "Deep link to Wosol functional",
      "Authentication tested end-to-end",
    ],
  },
  {
    id: 3,
    name: "Alpha build",
    when: "End of week 5",
    delivers: [
      "All features complete in dev",
      "Payment paths integrated",
      "Push notifications working",
      "Invoice + email notifications live",
    ],
  },
  {
    id: 4,
    name: "Beta + QA",
    when: "Mid week 6",
    delivers: [
      "End-to-end testing complete",
      "iOS + Android device QA passing",
      "Front desk staff training done",
      "Bug list reviewed and triaged",
    ],
  },
  {
    id: 5,
    name: "Launch",
    when: "End of week 6",
    delivers: [
      "Full sign-off across all features",
      "Production deployment complete",
      "Monitoring & alerts live",
      "Management demo prepared",
    ],
  },
];

// ────────────────────────────────────────────────────────────
// PDF · PAGE 9 — Risks & mitigations
// ────────────────────────────────────────────────────────────
export interface Risk {
  risk: string;
  likelihood: "Low" | "Medium" | "High";
  mitigation: string;
}

export const RISKS: Risk[] = [
  {
    risk: "Design feedback loops extend past week 2",
    likelihood: "Low",
    mitigation:
      "Two parallel design tracks. Weekly stakeholder reviews from week 1 to catch direction early.",
  },
  {
    risk: "Payment gateway integration issues",
    likelihood: "Medium",
    mitigation:
      "Start API design in week 2, test with sandbox during week 3 before live integration in week 4.",
  },
  {
    risk: "iOS App Store review delay",
    likelihood: "Low",
    mitigation:
      "Submit build at start of week 6 to allow review time before public launch.",
  },
  {
    risk: "QA finds critical bugs late in week 6",
    likelihood: "Medium",
    mitigation:
      "Both flows hit Alpha by end of week 5 — a full week is budgeted for QA + fixes.",
  },
  {
    risk: "Scope creep — features added mid-plan",
    likelihood: "Medium",
    mitigation:
      "Feature list locked at end of week 2. Any additions deferred to a follow-up sprint.",
  },
  {
    risk: "Front desk staff resist new system",
    likelihood: "Low",
    mitigation:
      "Training scheduled in week 6 before launch. Staff feedback collected in research week 1.",
  },
];

// ────────────────────────────────────────────────────────────
// Section navigation (only sections that mirror the PDF)
// ────────────────────────────────────────────────────────────
export const SECTIONS = [
  { id: "hero", label: "Cover" },
  { id: "summary", label: "Executive Summary" },
  { id: "gantt", label: "Feature Gantt" },
  { id: "breakdown", label: "Week-by-Week" },
  { id: "frontdesk", label: "Front Desk Catalog" },
  { id: "mobile", label: "Mobile Catalog" },
  { id: "milestones", label: "Key Milestones" },
  { id: "risks", label: "Risks & Mitigations" },
];
