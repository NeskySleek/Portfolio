export type CaseStudyImage = { src: string; alt: string; caption: string; group: "marketplace" | "ownership" | "story"; description?: string; featured?: boolean; appScreenshot?: boolean; mediaType?: "image" | "video"; section?: "context" | "problem" | "exploration" | "decisions" };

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
  status?: string;
  liveUrl?: string;
  storeLinks?: { ios: string; android: string };
  problem: string;
  insight: string;
  solution: string;
  learnings: string;
  caseStudy?: {
    scope: string;
    tools: string;
    platform: string;
    contextTitle?: string;
    contextBody?: string;
    problemTitle?: string;
    explorationTitle?: string;
    decisionsTitle?: string;
    reflectionTitle?: string;
    showDecisionList?: boolean;
    goals: string[];
    exploration: string;
    decisions: Array<{ title: string; body: string }>;
    images: CaseStudyImage[];
  };
};

export const projects: Project[] = [
  {
    slug: "lipaworld-webapp",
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
    slug: "lipaworld-mobile",
    number: "02",
    title: "Building the Lipaworld Mobile App: Marketplace × Wallet Integration",
    kicker: "Case Study / Mobile App / Fintech",
    summary: "Designing two focused products under one roof: a marketplace for everyday services and a full-featured wallet for moving and managing money.",
    year: "2025",
    role: "Product & Visual Designer",
    timeline: "January — September 2025",
    impact: "A clear marketplace and wallet experience",
    metric: "2",
    tags: ["Product strategy", "UX/UI", "Mobile"],
    color: "#2fbeae",
    storeLinks: {
      ios: "https://apps.apple.com/ng/app/lipaworld-global-banking/id6741941392",
      android: "https://play.google.com/store/apps/details?id=com.lipaworld"
    },
    problem: "Users came to Lipaworld for different reasons. Some wanted to buy vouchers and services quickly, while others wanted to send, receive, and manage money—especially from abroad. Blending both needs into one home experience risked confusion, cognitive overload, and a loss of clarity.",
    insight: "How might we give the marketplace and wallet enough space to feel complete, while keeping access between them effortless?",
    solution: "A top-level tab system separates the marketplace from the wallet. Each product has its own focused navigation and flows, but both remain immediately accessible from the same home experience.",
    learnings: "Closely related products do not need to share one interface. Clear separation made both experiences easier to understand, while a consistent system preserved the feeling of one connected Lipaworld product.",
    caseStudy: {
      scope: "Product Strategy · UX/UI · Branding",
      tools: "Figma",
      platform: "Mobile App (iOS & Android)",
      contextTitle: "Two powerful products,\none connected experience.",
      contextBody: "Lipaworld’s mobile app was designed to balance two distinct user needs: accessing everyday services through a marketplace and managing money through a full-featured wallet. The challenge was not simply combining both, but ensuring neither experience felt compromised. From the start, we treated the marketplace and the wallet as two powerful but different products living under one roof.",
      problemTitle: "Different intents,\none crowded home.",
      explorationTitle: "Separate the products,\nconnect the journeys.",
      decisionsTitle: "Marketplace and wallet,\neach with room to work.",
      reflectionTitle: "What the separation\nmade possible.",
      goals: [
        "Keep marketplace discovery fast and immediately understandable",
        "Give the wallet the depth and clarity of a standalone fintech product",
        "Make movement between both experiences effortless",
        "Build reusable flows for recipients, checkout, and money movement"
      ],
      exploration: "Early concepts blended marketplace actions, account balances, and money movement into one dashboard. The result asked users to process too much at once. Separating the products at the top level created a clearer mental model: browse and purchase in Marketplace; send, receive, and manage money in Wallet.",
      decisions: [
        {
          title: "Clear separation, seamless access",
          body: "A top-level tab system gives the Marketplace and Wallet their own focused home experiences. Each can be understood independently without making either one difficult to reach."
        },
        {
          title: "Design the marketplace around intent",
          body: "Vouchers lead the marketplace, with scannable discovery, a clear checkout entry point, and recipient options that adapt to sending to a Lipaworld user, an external recipient, or yourself."
        },
        {
          title: "Treat the wallet as a complete product",
          body: "The wallet is not a secondary feature. Its home, send-money, recipient, confirmation, and offramp flows were designed as a coherent fintech experience with clarity at every critical step."
        }
      ],
      images: [
        { src: "/images/case-studies/lipaworld-mobile/cover.png", alt: "Lipaworld mobile marketplace and wallet app cover", caption: "Lipaworld Mobile App", group: "marketplace" },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Global Banking.png", alt: "Lipaworld global banking app screen", caption: "Global Banking for Everyone", group: "marketplace", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Send and Receive stable coin.png", alt: "Lipaworld stablecoin transfer app screen", caption: "Send and Receive Stablecoins", group: "marketplace", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Spend and withdraw with ease.png", alt: "Lipaworld spending and withdrawal app screen", caption: "Spend and Withdraw with Ease", group: "marketplace", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Browse marketplace.png", alt: "Lipaworld mobile marketplace app screen", caption: "Browse Our Marketplace", group: "marketplace", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Multiple deposit options.png", alt: "Lipaworld mobile deposit options app screen", caption: "Multiple Deposit Options Available", group: "ownership", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Get USD EUR GBP account.png", alt: "Lipaworld multi-currency bank account app screen", caption: "Get a USD, EUR, or GBP Bank Account", group: "ownership", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/app-screenshots/Earn yield.png", alt: "Lipaworld yield earnings app screen", caption: "Earn Yield on Your Money", group: "ownership", appScreenshot: true },
        { src: "/images/case-studies/lipaworld-mobile/separation.jpg", alt: "Lipaworld mobile app marketplace and wallet tabs", caption: "Clear Separation, Seamless Access", group: "marketplace", featured: true, description: "Top-level Marketplace and Wallet tabs allow each experience to remain focused while keeping both immediately accessible." },
        { src: "/images/case-studies/lipaworld-mobile/marketplace-home.jpg", alt: "Lipaworld mobile marketplace home vouchers page", caption: "Marketplace Home (Vouchers Page)", group: "marketplace", featured: true, description: "Vouchers are the primary focus, helping users understand Lipaworld’s value within seconds of opening the app." },
        { src: "/images/case-studies/lipaworld-mobile/checkout-cart.jpg", alt: "Lipaworld mobile marketplace cart", caption: "Cart (Checkout Entry Point)", group: "marketplace", featured: true, description: "A clear overview lets users confirm intent before deciding how the voucher will be used or sent." },
        { src: "/images/case-studies/lipaworld-mobile/checkout-lipaworld.jpg", alt: "Lipaworld mobile checkout for sending to a Lipaworld user", caption: "Send to Lipaworld User", group: "marketplace", featured: true, description: "Saved recipients minimize input and make sending to an existing Lipaworld user familiar and fast." },
        { src: "/images/case-studies/lipaworld-mobile/checkout-external.jpg", alt: "Lipaworld mobile checkout for sending to an external recipient", caption: "Send to Non-Lipaworld User", group: "marketplace", featured: true, description: "The external-recipient flow introduces enough structure for accuracy without feeling technical." },
        { src: "/images/case-studies/lipaworld-mobile/checkout-self.jpg", alt: "Lipaworld mobile checkout for purchasing for yourself", caption: "Send to Self", group: "marketplace", featured: true, description: "The same checkout system adapts cleanly for users purchasing vouchers for their own use." },
        { src: "/images/case-studies/lipaworld-mobile/checkout-payment.jpg", alt: "Lipaworld mobile marketplace payment confirmation", caption: "Marketplace Payment", group: "marketplace", featured: true, description: "Cost, payment method, and confirmation come together clearly at the most critical point in the journey." },
        { src: "/images/case-studies/lipaworld-mobile/marketplace-saved.jpg", alt: "Saved recipients in the Lipaworld marketplace", caption: "Marketplace Saved Recipients", group: "marketplace", featured: true, description: "Saved recipients reduce repetitive input and build confidence in repeat transactions." },
        { src: "/images/case-studies/lipaworld-mobile/marketplace-users.jpg", alt: "Lipaworld users in marketplace recipients", caption: "Marketplace Lipaworld Users", group: "marketplace", featured: true, description: "Lipaworld users are surfaced clearly so peer-to-peer voucher sending feels native to the ecosystem." },
        { src: "/images/case-studies/lipaworld-mobile/marketplace-vouchers.jpg", alt: "Owned vouchers in the Lipaworld mobile marketplace", caption: "Owned Vouchers", group: "marketplace", featured: true, description: "Owned vouchers remain visible as assets users can return to, rather than disappearing after a transaction." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-home.jpg", alt: "Lipaworld mobile wallet home", caption: "Wallet Home", group: "ownership", featured: true, description: "The wallet is presented as a complete financial tool, not a secondary feature attached to the marketplace." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-send.jpg", alt: "Send money to a Lipaworld user from the wallet", caption: "Wallet — Send Money", group: "ownership", featured: true, description: "The send-money flow uses familiar recipients and direct actions to keep money movement clear." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-recipient.jpg", alt: "Selecting a recipient in the Lipaworld wallet", caption: "Select Recipient", group: "ownership", featured: true, description: "Recipient selection keeps saved people and relevant account information close to the decision." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-confirm.jpg", alt: "Lipaworld wallet transfer confirmation", caption: "Transfer Confirmation", group: "ownership", featured: true, description: "The confirmation step brings recipient, amount, and transaction details together before money moves." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-offramp.jpg", alt: "External bank recipients in the Lipaworld wallet", caption: "Offramp Recipients", group: "ownership", featured: true, description: "External recipients save bank details instead of Lipaworld tags, supporting repeat offramp transactions." },
        { src: "/images/case-studies/lipaworld-mobile/wallet-users.jpg", alt: "Lipaworld users in wallet recipients", caption: "Wallet Lipaworld Users", group: "ownership", featured: true, description: "Lipaworld users remain clearly distinguished while recipients from previous transactions are saved for reuse." }
      ]
    }
  },
  {
    slug: "cuppidart",
    number: "03",
    title: "Cuppidart — Designing a Digital Love-Letter Experience",
    kicker: "Case Study / Web MVP / Creative Tools",
    summary: "An early MVP for composing, personalising, and sending expressive digital love letters in one playful canvas.",
    year: "In progress",
    role: "Product & Visual Designer",
    timeline: "MVP — In progress",
    impact: "An evolving creative-writing MVP",
    metric: "MVP",
    tags: ["Product design", "UX/UI", "Creative tools"],
    color: "#df7779",
    status: "MVP · In progress",
    liveUrl: "https://cupiddart.com/",
    problem: "Digital messages are easy to send, but they often flatten the personality, pacing, and keepsake quality of a handwritten letter. The MVP explores how a lightweight browser-based tool can make a personal note feel deliberately composed without turning expression into a complex design task.",
    insight: "How might we make a digital love letter feel personal and expressive while keeping the act of writing simple?",
    solution: "A single guided canvas that moves from writing to personalisation and sending. People compose the letter first, then shape its mood through text styles, canvases, themes, and stickers before entering a separate send flow.",
    learnings: "Cuppidart is an evolving MVP, not a finished product. The current release establishes the core creation flow and is helping reveal where the editor, sending experience, responsiveness, accessibility, and content safeguards need more iteration. I’ll continue updating this case study as the product develops.",
    caseStudy: {
      scope: "Product Strategy · UX/UI · Visual Design",
      tools: "Figma",
      platform: "Responsive Web MVP",
      contextTitle: "Make a digital note\nfeel deliberately made.",
      contextBody: "Cuppidart began as an exploration of a simple question: what would make a digital love letter feel considered rather than disposable? The current product is an early MVP focused on the smallest complete journey—from an empty canvas to a personalised letter and a clear sending moment.",
      problemTitle: "Expression gets lost\nin the speed of chat.",
      explorationTitle: "Write first,\nthen shape the mood.",
      decisionsTitle: "One canvas,\nseveral layers of expression.",
      reflectionTitle: "An MVP designed\nto keep evolving.",
      showDecisionList: true,
      goals: [
        "Keep writing at the centre of the experience",
        "Offer meaningful personalisation without a complex design tool",
        "Separate composing from the final sending decision",
        "Use the MVP to learn before expanding the product"
      ],
      exploration: "The sequence was intentionally kept familiar. A person writes the title and message before styling the words or decorating the page. Personalisation then builds in layers—text treatment, canvas, theme, and stickers—so each decision changes the feeling of the same letter without interrupting the act of writing.",
      decisions: [
        {
          title: "Keep composition at the centre",
          body: "The title and body remain the primary objects on the canvas. Editing starts with the words, while visual controls stay secondary so the product feels like a letter-writing experience rather than a blank design tool."
        },
        {
          title: "Layer personality without leaving the canvas",
          body: "Text styles, canvas formats, themes, and stickers all update the same composition. The immediate feedback helps people build a mood progressively while preserving their place in the story."
        },
        {
          title: "Make sending a deliberate final moment",
          body: "The send flow is separated from creation so people can review the letter before committing. This gives the emotional action of sending its own clear confirmation point."
        }
      ],
      images: [
        { src: "/images/case-studies/Cuppidart/Cover.png", alt: "Cuppidart digital love-letter editor cover", caption: "Cuppidart MVP", group: "story" },
        { src: "/images/case-studies/Cuppidart/Cuppidart.mp4", alt: "Cuppidart MVP product walkthrough", caption: "The Cuppidart MVP", group: "story", featured: true, mediaType: "video", section: "context", description: "A short end-to-end view of the current MVP: compose a letter, personalise its visual character, and prepare it to be sent." },
        { src: "/images/case-studies/Cuppidart/Write title and content.mp4", alt: "Writing a title and message in Cuppidart", caption: "Start with the words", group: "story", featured: true, mediaType: "video", section: "exploration", description: "The flow begins with the letter itself. Title and body are given priority before visual choices enter the experience." },
        { src: "/images/case-studies/Cuppidart/Change Text Style.mp4", alt: "Changing text styles in Cuppidart", caption: "Shape the voice", group: "story", featured: true, mediaType: "video", section: "exploration", description: "Text styling adds tone without moving the writer away from the composition." },
        { src: "/images/case-studies/Cuppidart/Change Canvas.mp4", alt: "Changing the letter canvas in Cuppidart", caption: "Change the canvas", group: "story", featured: true, mediaType: "video", section: "decisions", description: "Canvas options change the framing of the letter while preserving its content and editing state." },
        { src: "/images/case-studies/Cuppidart/Change Themes.mp4", alt: "Changing letter themes in Cuppidart", caption: "Set the mood with themes", group: "story", featured: true, mediaType: "video", section: "decisions", description: "Themes provide a faster, more cohesive way to change the visual mood of the entire letter." },
        { src: "/images/case-studies/Cuppidart/Add Stickers.mp4", alt: "Adding stickers to a Cuppidart letter", caption: "Add playful details", group: "story", featured: true, mediaType: "video", section: "decisions", description: "Stickers add a lighter expressive layer after the main message and visual direction are already established." },
        { src: "/images/case-studies/Cuppidart/Send Letter modal.mp4", alt: "Opening the send-letter flow in Cuppidart", caption: "Review before sending", group: "story", featured: true, mediaType: "video", section: "decisions", description: "Sending is treated as a distinct final step, giving the writer a clear moment to move from making to sharing." }
      ]
    }
  },
  {
    slug: "lets-go-drive",
    number: "04",
    title: "Let’s Go Drive — Designing a Clearer Car-Rental Journey",
    kicker: "Case Study / Mobile App / Mobility",
    summary: "An end-to-end mobile experience that brings vehicle discovery, rental details, booking, order tracking, and payments into one coherent journey.",
    year: "Customer MVP",
    role: "Product Designer",
    timeline: "Customer MVP · Iterating",
    impact: "A connected rental journey from search to return",
    metric: "End-to-end",
    tags: ["Product design", "UX/UI", "Mobility"],
    color: "#2f8f83",
    status: "Customer MVP",
    problem: "Car-rental journeys ask people to make several high-stakes decisions—where and when to drive, which vehicle fits the trip, what the rental includes, and how the booking will be managed. When these decisions are split across disconnected screens, confidence drops quickly.",
    insight: "How might we keep people informed and oriented from their first search through booking, pickup, payment, and return?",
    solution: "A connected mobile journey organized around the trip itself. Discovery begins with location and availability, vehicle details make the offer easier to evaluate, a guided booking flow preserves every choice, and orders and wallet views keep the rental understandable after checkout.",
    learnings: "A rental product has to communicate continuity as clearly as it communicates inventory. The strongest concepts repeatedly surfaced the current trip, preserved selections between steps, and made operational states visible without overwhelming the core decision.",
    caseStudy: {
      scope: "Product Strategy · UX/UI · Interaction Design",
      tools: "Figma",
      platform: "Mobile App · Customer MVP",
      contextTitle: "Plan the drive,\nnot the paperwork.",
      contextBody: "Let’s Go Drive explores a complete mobile car-rental experience—from onboarding and vehicle discovery to booking, order management, and payment. The design treats every screen as part of one continuous trip rather than a collection of separate transactions.",
      problemTitle: "Too many decisions,\nnot enough continuity.",
      explorationTitle: "Organize the product\naround the journey.",
      decisionsTitle: "Confidence at every\nstep of the rental.",
      reflectionTitle: "A foundation ready\nfor real-world testing.",
      showDecisionList: true,
      goals: [
        "Make relevant vehicles easy to discover by location and date",
        "Help people compare a rental with enough detail to decide confidently",
        "Preserve context across booking, payment, and confirmation",
        "Make active, upcoming, and completed rentals easy to understand",
        "Provide clear recovery states when inventory or connectivity is unavailable"
      ],
      exploration: "The exploration follows the complete rental journey: brand and splash moments, progressive onboarding and permissions, light and dark discovery, vehicle evaluation, booking, the full order lifecycle, wallet and profile tools, support pages, and recovery states. Reusable variables keep those experiences coherent across themes and changing product conditions.",
      decisions: [
        {
          title: "Begin with trip intent",
          body: "Location, dates, time, and vehicle needs shape discovery from the start. This keeps recommendations relevant and lets people understand availability before investing effort in a specific car."
        },
        {
          title: "Make the vehicle easy to evaluate",
          body: "Images, specifications, rental terms, reviews, and pricing are grouped into a progressive detail view so people can answer practical questions without losing the primary booking action."
        },
        {
          title: "Keep the booking context intact",
          body: "A guided booking sequence carries the selected vehicle and trip details forward. Review and confirmation screens bring the important choices together before payment rather than asking people to remember earlier steps."
        },
        {
          title: "Design beyond checkout",
          body: "Upcoming, active, and completed orders remain visible alongside search, saved details, and wallet activity. The product continues supporting the renter after a reservation is made."
        },
        {
          title: "Design the system, not only the happy path",
          body: "Shared variables, theme-aware discovery, support tools, and explicit empty and error states make the experience resilient beyond the primary booking flow."
        }
      ],
      images: [
        { src: "/images/case-studies/lets-go-drive/Cover.png", alt: "Let’s Go Drive mobile car-rental product cover", caption: "Let’s Go Drive mobile experience", group: "story" },
        { src: "/images/case-studies/lets-go-drive/Splash Screens.jpg", alt: "Let’s Go Drive splash and introductory screens", caption: "Set the tone before the trip", group: "story", featured: true, section: "context", description: "Brand and introductory moments establish a clear, practical promise before asking the driver to begin setup." },
        { src: "/images/case-studies/lets-go-drive/Onboarding.jpg", alt: "Let’s Go Drive profile, phone verification, location, permission, and unavailable vehicle screens", caption: "Progressive onboarding and permissions", group: "story", featured: true, section: "context", description: "Profile, verification, location, and permission steps arrive progressively, with a clear unavailable-vehicle state when the trip cannot yet continue." },
        { src: "/images/case-studies/lets-go-drive/Home.jpg", alt: "Let’s Go Drive light-theme home and vehicle discovery screens", caption: "Location-aware vehicle discovery", group: "story", featured: true, section: "problem", description: "The home experience organizes popular rentals and vehicle categories around the driver’s immediate discovery needs." },
        { src: "/images/case-studies/lets-go-drive/Home Dark mode.jpg", alt: "Let’s Go Drive dark-theme home and vehicle discovery screens", caption: "One discovery system across themes", group: "story", featured: true, section: "exploration", description: "The same information hierarchy remains legible and familiar when the interface moves into dark mode." },
        { src: "/images/case-studies/lets-go-drive/Variables.png", alt: "Figma variable collections used for Let’s Go Drive interface tokens and themes", caption: "Reusable interface foundations", group: "story", featured: true, section: "exploration", description: "Shared variables connect button behavior and light–dark presentation, reducing visual drift as the product expands." },
        { src: "/images/case-studies/lets-go-drive/Empty States.jpg", alt: "Let’s Go Drive unsupported area, offline, temporary issue, and vehicle loading failure states", caption: "Recovery states for real rental conditions", group: "story", featured: true, section: "exploration", description: "Explicit location, connectivity, service, and content states explain what happened and give the driver a practical next step." },
        { src: "/images/case-studies/lets-go-drive/Vehicle Information.jpg", alt: "Let’s Go Drive rent details, vehicle specifications, features, and reviews", caption: "Evaluate the full rental offer", group: "story", featured: true, section: "decisions", description: "Pricing, owner details, specifications, features, and reviews form one progressive decision surface." },
        { src: "/images/case-studies/lets-go-drive/Booking Flow.jpg", alt: "Let’s Go Drive dates, add-ons, payment summary, and booking confirmation flow", caption: "Carry every choice into booking", group: "story", featured: true, section: "decisions", description: "Dates, timing, add-ons, payment, totals, and confirmation stay connected so the renter never has to reconstruct the trip." },
        { src: "/images/case-studies/lets-go-drive/Orders.jpg", alt: "Let’s Go Drive empty, upcoming, active, completed, rating, and rebooking order states", caption: "Support the complete rental lifecycle", group: "story", featured: true, section: "decisions", description: "Order states surface pickup, progress, return, completion, rating, and rebooking information when each becomes relevant." },
        { src: "/images/case-studies/lets-go-drive/Wallet.jpg", alt: "Let’s Go Drive wallet empty state, balance, transactions, top-up, and withdrawal screens", caption: "Keep payments connected to the trip", group: "story", featured: true, section: "decisions", description: "Wallet setup, transaction history, top-up, and withdrawal support rental activity without competing with discovery." },
        { src: "/images/case-studies/lets-go-drive/Profile.jpg", alt: "Let’s Go Drive profile, account details, and delete-account screens", caption: "Account control beyond the booking", group: "story", featured: true, section: "decisions", description: "Profile details and transparent account deletion controls keep personal information manageable throughout the relationship." },
        { src: "/images/case-studies/lets-go-drive/Other Pages.jpg", alt: "Let’s Go Drive preferences, notifications, FAQs, support, and sign-out screens", caption: "Preferences, help, and support", group: "story", featured: true, section: "decisions", description: "Theme and notification preferences sit alongside FAQs, direct support channels, and a clear sign-out confirmation." }
      ]
    }
  },
  {
    slug: "kinetic-care",
    number: "05",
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

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug) ??
  (slug === "ledgerly"
    ? projects.find((project) => project.slug === "lipaworld-mobile")
    : slug === "open-circles"
      ? projects.find((project) => project.slug === "lipaworld-webapp")
      : undefined);
