export type CaseStudyImage = { src: string; alt: string; caption: string; group: "marketplace" | "ownership"; description?: string; featured?: boolean; mediaType?: "image" | "video" };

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
  caseStudy?: {
    scope: string;
    tools: string;
    platform: string;
    goals: string[];
    exploration: string;
    decisions: Array<{ title: string; body: string }>;
    images: CaseStudyImage[];
  };
};

export const projects: Project[] = [
  {
    slug: "open-circles",
    number: "01",
    title: "Defining Lipaworld Marketplace Web App",
    kicker: "Case Study / Web App / E-Commerce",
    summary: "Evolving Lipaworld into a marketplace-first product where familiar services lead and the financial layer works quietly in the background.",
    year: "2025",
    role: "Product & Visual Designer",
    timeline: "Feb — April 2025",
    impact: "A scalable marketplace-first foundation",
    metric: "MVP",
    tags: ["Product strategy", "UX/UI", "Branding"],
    color: "#2fbeae",
    problem: "Most cross-border and digital payment platforms expose users to complex financial concepts, demand trust before showing immediate value, and focus on wallets instead of outcomes. Lipaworld's users wanted utility, clarity, and confidence—not another product that felt technical or overwhelming.",
    insight: "How might we design a marketplace experience that feels familiar and useful, while abstracting away financial complexity?",
    solution: "A category-first marketplace built around familiar actions: browsing services, choosing what is needed, and completing a transaction. Accounts, balances, and the underlying financial system appear progressively, only when they add value.",
    learnings: "Clarity beats flexibility at the MVP stage. Leading with useful outcomes made the product easier to understand, created trust earlier, and established a structure that can grow across markets and service categories.",
    caseStudy: {
      scope: "Product Strategy · UX/UI · Branding",
      tools: "Figma",
      platform: "Web App",
      goals: [
        "Make the marketplace the primary entry point",
        "Allow users to quickly find and purchase services",
        "Build trust through clarity and structure",
        "Design a system that can scale across many categories"
      ],
      exploration: "Early exploration focused on mental models. A wallet-first navigation was discarded because it surfaced complexity too early, while a mixed dashboard became too noisy. The chosen category-first approach organizes the experience around actions people already understand: browsing, selecting a service, and completing a transaction.",
      decisions: [
        {
          title: "Make value immediately visible",
          body: "The marketplace communicates value before commitment. People can explore familiar categories and services before creating an account; first-time users select a market so availability and pricing stay relevant; after sign-up, the same structure is retained and subtly personalized."
        },
        {
          title: "Support browsing and direct intent",
          body: "Recognizable categories reduce cognitive load and create a structure that can grow with new services. Search complements this browsing-first model for people who already know what they need, while layered voucher previews reveal essential information before expanding into full details."
        },
        {
          title: "Create ownership beyond the transaction",
          body: "The profile becomes a clear hub for account information, balance, saved recipients, rewards, and owned vouchers. This shifts Lipaworld from a one-off transaction tool into a platform users can confidently return to."
        }
      ],
      images: [
        { src: "/images/case-studies/lipaworld/marketplace-overview.png", alt: "Lipaworld marketplace web app overview", caption: "Marketplace overview", group: "marketplace" },
        { src: "/images/case-studies/lipaworld/shop-before-signup.mp4", alt: "Lipaworld marketplace shop before sign-up walkthrough", caption: "Shop (Before Sign-up)", group: "marketplace", featured: true, mediaType: "video", description: "Before creating an account, people can browse familiar categories and services to understand Lipaworld’s value first. The marketplace stays useful before asking for commitment, reducing friction and building trust early." },
        { src: "/images/case-studies/lipaworld/geo-market.jpg", alt: "Lipaworld geo-market selection", caption: "Geo-market selection", group: "marketplace" },
        { src: "/images/case-studies/lipaworld/shop-after-signup.png", alt: "Lipaworld marketplace after sign-up", caption: "Shop (After Sign-up)", group: "marketplace", featured: true, description: "After sign-up, the marketplace retains its structure while subtly personalizing the experience. This continuity reinforces familiarity while signaling progression and trust." },
        { src: "/images/case-studies/lipaworld/categories.jpg", alt: "Lipaworld marketplace categories", caption: "Categories view", group: "marketplace" },
        { src: "/images/case-studies/lipaworld/search.gif", alt: "Searching for services in Lipaworld", caption: "Search", group: "marketplace" },
        { src: "/images/case-studies/lipaworld/voucher-preview.mp4", alt: "Lipaworld voucher preview expanding to its full details", caption: "Voucher Preview → Full View", group: "marketplace", featured: true, mediaType: "video", description: "The voucher preview presents essential information upfront, while the full view expands on details such as value, usage, and validity. This layered approach supports confident decision-making without overwhelming the user." },
        { src: "/images/case-studies/lipaworld/profile.png", alt: "Lipaworld profile overview menu", caption: "Profile Overview", group: "ownership", featured: true, description: "The profile serves as a central hub for managing personal information, activity, and value within Lipaworld, marking the transition from transaction to ownership." },
        { src: "/images/case-studies/lipaworld/account-information.png", alt: "Lipaworld account information dashboard", caption: "Account Information", group: "ownership", featured: true, description: "Account details are presented clearly and unobtrusively, allowing users to manage their identity and preferences without distraction." },
        { src: "/images/case-studies/lipaworld/balance.png", alt: "Lipaworld account balance dashboard", caption: "Account Balance", group: "ownership", featured: true, description: "The balance view emphasizes clarity and trust, providing users with a simple understanding of their available value." },
        { src: "/images/case-studies/lipaworld/recipients.jpg", alt: "Lipaworld saved recipients", caption: "Lipaworld and saved recipients", group: "ownership" },
        { src: "/images/case-studies/lipaworld/rewards.png", alt: "Lipaworld rewards dashboard", caption: "Rewards", group: "ownership", featured: true, description: "The rewards section reinforces long-term engagement by highlighting benefits earned through continued use of the platform." },
        { src: "/images/case-studies/lipaworld/vouchers.png", alt: "Owned vouchers in Lipaworld", caption: "My vouchers", group: "ownership" }
      ]
    }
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
