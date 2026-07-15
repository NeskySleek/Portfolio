export type Project = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
  year: string;
  role: string;
  timeline: string;
  impact: string;
  metric: string;
  tags: string[];
  color: string;
  problem: string;
  insight: string;
  solution: string;
  learnings: string;
};

export const projects: Project[] = [
  {
    slug: "open-circles",
    number: "01",
    title: "Open Circles",
    kicker: "Community / Social Product",
    summary: "Turning scattered interest groups into small, trusted circles people return to.",
    year: "2026",
    role: "Lead Product Designer",
    timeline: "14 weeks",
    impact: "+42% meaningful replies",
    metric: "2.4×",
    tags: ["Product strategy", "Research", "Interaction"],
    color: "#ff5a36",
    problem: "Large community feeds created noise, not belonging. New members struggled to find the few people and conversations that actually mattered.",
    insight: "Belonging grew from repeated, small-group interactions—not from bigger audiences or more content.",
    solution: "A circle-first model that matches people around intent, then uses lightweight rituals and contextual prompts to keep conversation alive.",
    learnings: "Designing for healthy communities means optimizing for trust and return quality—not raw session time."
  },
  {
    slug: "ledgerly",
    number: "02",
    title: "Ledgerly",
    kicker: "Fintech / Mobile",
    summary: "Making daily cash flow legible for independent businesses across West Africa.",
    year: "2025",
    role: "Senior Product Designer",
    timeline: "10 weeks",
    impact: "31% faster reconciliation",
    metric: "31%",
    tags: ["Fintech", "Systems", "Mobile"],
    color: "#2067ff",
    problem: "Small business owners were stitching together receipts, bank alerts, and memory to understand whether the day was profitable.",
    insight: "People did not need more accounting features. They needed a calm, reliable answer to one question: ‘How did today go?’",
    solution: "A daily ledger with plain-language summaries, confidence cues, and a reconcile flow designed for interrupted, one-handed use.",
    learnings: "Clarity is a product feature. The best financial interface made complex data feel reassuring without hiding uncertainty."
  },
  {
    slug: "kinetic-care",
    number: "03",
    title: "Kinetic Care",
    kicker: "Health / Service Design",
    summary: "A gentler recovery companion for patients rebuilding movement after injury.",
    year: "2024",
    role: "Product Design Consultant",
    timeline: "8 weeks",
    impact: "+27% plan completion",
    metric: "+27%",
    tags: ["Health", "Accessibility", "Prototyping"],
    color: "#86c45a",
    problem: "Recovery plans felt clinical and unforgiving, causing patients to disengage on difficult days.",
    insight: "Patients needed progress to reflect effort and context—not only whether every exercise was completed.",
    solution: "An adaptive plan with energy check-ins, forgiving streaks, motion guidance, and human follow-up when confidence drops.",
    learnings: "Care products should acknowledge imperfect days. Compassionate defaults can materially improve adherence."
  }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
