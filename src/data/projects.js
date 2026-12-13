// Resolved project imagery via Vite glob so both dev and production builds bundle reliably.
const projectAssets = import.meta.glob("./projects/**/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

function asset(relativePath) {
  const key = `./projects/${relativePath}`;
  return projectAssets[key] || "";
}

export const categories = [
  "All",
  "Product & Systems",
  "Mobile UX",
  "E-commerce",
  "Concept & Brand",
];

export const projects = [
  {
    id: "ledger",
    index: "01",
    title: "Ledger",
    tagline: "Every entry belongs to a bigger picture.",
    client: "In-House Financial Platform",
    year: "2026",
    isMostRecent: true,
    narrativeAngle: "Workflow-led",
    narrativeHook: "Understanding a complex product through its workflows.",
    status: "In-house Beta · Ongoing Development",
    statusTone: "active",
    whyItsHere:
      "My most recent work — and the clearest proof of how I design and build multi-entity systems where structure matters more than surface polish.",
    exactRole:
      "UI/UX Designer & Front-End Developer — owned information architecture, workflow design, access governance UI, and front-end implementation.",
    description:
      "An in-house financial management platform connecting personal and business contexts across entities, accounts, transactions, allocations, and role-based permissions.",
    image: asset("ledger/ledgerhero.png"),
    secondaryImages: [asset("ledger/03.png"), asset("ledger/05.png")],
    accentColor: "#6366F1",
    categories: ["Product & Systems", "Mobile UX"],
    tags: [
      "Multi-Entity Systems",
      "Information Architecture",
      "Role-Based Access",
      "Front-End Dev",
    ],
    featured: true,
    caseStudy: {
      role: "UI/UX Designer & Front-End Developer",
      timeline: "In-House Beta · 2026 (Ongoing)",
      services: [
        "Product Design",
        "Information Architecture",
        "Workflow Design",
        "Access Control UX",
        "Front-End Implementation",
      ],
      intro:
        "Ledger is an in-house financial management platform built for people and teams juggling both personal and business finances across multiple entities, accounts, currencies, and collaborators. Instead of treating transactions as isolated rows, every record stays tied to who owns it, which entity it belongs to, and who is allowed to touch it.",
      tldr: {
        problem:
          "Standard finance trackers flatten everything into a single feed of isolated transactions. Once multiple legal entities, shared accounts, and collaborators enter the picture, context breaks down fast.",
        researchAndShift:
          "Mapping real bookkeeping routines revealed users constantly flip between two mental models: 'What happened in this bank account?' and 'What does this entity owe or spend?' That directly produced Ledger's dual Account/Entity navigation lenses.",
        honestOutcome:
          "Currently in active in-house beta and ongoing development. No fabricated usability lift or revenue numbers claimed — the focus is real workflow clarity under daily internal use.",
      },
      rejectedIdeas: [
        {
          idea: "Single unified personal + business transaction feed",
          whyRejected:
            "Early drafts mixed personal expenses with business accounts under one list with color tags. In practice, one mis-tagged expense polluted business reporting, so we built an explicit 3-part transaction split sheet separating personal and business contexts.",
        },
        {
          idea: "Unconstrained filter drawers with nested dropdowns",
          whyRejected:
            "Tested checkbox lists versus chip selectors side by side for categories, accounts, and date ranges. Chips worked for short sets but became noisy with 15+ accounts; we kept structured lists with instant Apply/Reset and documented both alternatives honestly rather than claiming an A/B winner.",
        },
      ],
      edgeCases: [
        "Unallocated records: Imported bank lines without an entity or category stay surfaced in a dedicated 'Needs Context' queue instead of vanishing into 'Uncategorized'.",
        "Split transactions across owners: One payment can be split proportionally between personal and multiple business entities while validating that splits sum to 100%.",
        "Role boundary conflicts: Separated Entity access, Account access, and User navigation visibility so a collaborator can log expenses without seeing unrelated owner balances.",
      ],
      highlightsSummary: [
        { label: "Core Workflows", value: "6" },
        { label: "Navigation Lenses", value: "Account + Entity" },
        { label: "Status", value: "In-House Beta" },
      ],
      sections: [
        {
          id: "problem-space",
          phase: "01",
          label: "The Problem",
          heading: "Isolated transactions break down once multiple entities exist",
          image: asset("ledger/02.png"),
          body: [
            "Most finance apps assume one person, one wallet, and a flat list of expenses. The moment a founder or finance lead tracks multiple business entities alongside personal accounts, spreadsheets take over and visibility disappears.",
            "The core problem wasn't visual polish — it was preserving relationships between accounts, entities, categories, currencies, and stakeholders without turning every screen into an accounting textbook.",
          ],
          highlights: [
            "Fragmented account & entity records",
            "Personal and business spending colliding",
            "Multi-owner visibility without accidental exposure",
          ],
        },
        {
          id: "system-architecture",
          phase: "02",
          label: "Follow the Relationship",
          heading: "Two parallel navigation lenses instead of one rigid tree",
          image: asset("ledger/03.png"),
          body: [
            "Rather than forcing users down a single hierarchy, Ledger pairs an Account perspective (account list -> transactions -> linked entities) with an Entity perspective (entity list -> categories -> linked accounts).",
            "Every entry stays anchored to a single source of truth while adapting to whichever question the user is asking in the moment.",
          ],
          highlights: [
            "Entity-based financial structure",
            "Account-first and Entity-first views",
            "Multi-currency support built into core records",
          ],
        },
        {
          id: "context-and-splits",
          phase: "03",
          label: "Give Amounts Context",
          heading: "Turning unallocated entries into clean personal & business splits",
          image: asset("ledger/05.png"),
          body: [
            "Manual entries and imported bank records rarely arrive neatly labeled. Ledger surfaces unallocated records clearly and lets users assign entities, categories, or split a single receipt across personal and business contexts in a 3-part split sheet.",
          ],
          highlights: [
            "Unallocated queue for imported transactions",
            "3-part personal vs. business split sheet",
            "Zero-sum validation before saving allocations",
          ],
        },
        {
          id: "access-governance",
          phase: "04",
          label: "Define Boundaries",
          heading: "Granular role-based access without admin paralysis",
          image: asset("ledger/04.png"),
          body: [
            "Collaborating on finances requires strict boundaries. Ledger splits governance into three clear planes: Entity access controls, Account access controls, and User navigation access.",
            "Admins can invite team members or accountants with exact visibility instead of handing over all-or-nothing credentials.",
          ],
          highlights: [
            "Entity-level permissions",
            "Account-level visibility rules",
            "Scoped navigation per role",
          ],
        },
        {
          id: "visibility-and-filters",
          phase: "05",
          label: "Find Relevant Records",
          heading: "Structured summaries, filters, and operational clarity",
          image: asset("ledger/06.png"),
          body: [
            "Financial tools accumulate thousands of entries quickly. Filtering by category, account, and date range — paired with transparent Apply/Reset states — helps users isolate answers in seconds.",
            "During exploration, we compared checkbox lists against chip filters side by side to evaluate scannability under dense account lists.",
          ],
        },
        {
          id: "future-and-reflection",
          phase: "06",
          label: "What's Next & Reflection",
          heading: "Structure before interface — and building what I designed",
          image: asset("ledger/08.png"),
          body: [
            "Working across both UI/UX and front-end development forced every design decision to survive real state management, edge cases, and form validation.",
            "Next iterations explore smart transaction categorization and anomaly surfacing — built on top of the structured entity model already in beta.",
          ],
        },
      ],
    },
  },
  {
    id: "helpi",
    index: "02",
    title: "HELPI",
    tagline: "A new client experience within an existing service.",
    client: "On-Demand Service Platform",
    year: "2025",
    isMostRecent: false,
    narrativeAngle: "Problem-led",
    narrativeHook: "Designing around real-world constraints — including why production stalled.",
    status: "Beta Tested · Unsuccessful Production Rollout",
    statusTone: "honest",
    whyItsHere:
      "Included intentionally as a 'good journey + hard lesson' case study: strong multi-role UX design that collided with legacy Framework7 engineering constraints after beta.",
    exactRole:
      "Product Designer — owned the Client App end-to-end (Rides, Courier, Home Services), plus the Helper multi-job workflow and Admin payment flow inside existing apps.",
    description:
      "Redesigning a multi-sided service platform (Customer App, Helper App, and Admin Portal) to reduce booking friction, prevent service disputes, and clarify field workflows.",
    image: asset("helpi/Hero.png"),
    secondaryImages: [asset("helpi/05.png"), asset("helpi/06.png")],
    accentColor: "#7C3AED",
    categories: ["Product & Systems", "Mobile UX"],
    tags: [
      "Multi-Role UX",
      "Service Design",
      "Dispute Prevention",
      "Real Constraints",
    ],
    featured: true,
    caseStudy: {
      role: "Product Designer (Client App E2E · Helper Multi-Job · Admin Payments)",
      timeline: "Product Ecosystem · 2025",
      services: [
        "Product Design",
        "Service Ecosystem UX",
        "Workflow Design",
        "Prototyping",
        "Design System",
      ],
      intro:
        "I joined HELPI after the service was already live. Rather than pretending I designed the entire legacy suite from scratch, my ownership was clear: I designed and prototyped the new Client App end-to-end across Rides, Courier deliveries, and Home & Personal Services, redesigned the multi-job workflow inside the existing Helper App, and designed the payment & dispute-resolution flow inside the Admin Portal.",
      tldr: {
        problem:
          "Customers faced high onboarding and booking friction across three very different service verticals, helpers struggled to juggle active jobs in the field, and disputes arose over whether a helper actually arrived or finished.",
        researchAndShift:
          "Reviewing real user flows showed ambiguity at handoff moments (arrival, start, completion) caused most support escalations — leading to OTP arrival verification, clear cancellation/rescheduling paths, and explicit admin payment states.",
        honestOutcome:
          "Beta tested with positive client feedback on the Client App's direction, but the production rollout was unsuccessful: the product sat on an inherited Framework7 implementation where required UI/workflow changes proved too brittle to deliver and maintain.",
      },
      rejectedIdeas: [
        {
          idea: "Upfront full-profile onboarding before browsing services",
          whyRejected:
            "Early onboarding concepts demanded multiple profile and address steps before users could even see available services. Every extra pre-browse screen risked abandonment, so we deferred non-essential inputs until checkout.",
        },
        {
          idea: "Treating Figma prototypes as a handoff spec independent of Framework7",
          whyRejected:
            "The biggest lesson of the project: validating a polished prototype is not the same as validating what the legacy codebase can sustainably ship. Engineering constraints must sit inside design reviews from week one.",
        },
      ],
      edgeCases: [
        "Post-booking changes: Designed explicit flows for reviewing upcoming bookings, cancelling safely, picking another time slot, and confirming rescheduled plans.",
        "Service disputes & proof of work: Added OTP arrival verification and completion validation checkpoints so neither customer nor helper relies on verbal claims.",
        "Admin payment state machine: Mapped clear states and actions across Pending, Processing, Completed, Disputed, and Cancelled (approve, cancel, resolve, plus payment-method management).",
      ],
      highlightsSummary: [
        { label: "Scope Owned", value: "Client E2E + 2 Flows" },
        { label: "Verticals", value: "Rides · Courier · Home" },
        { label: "Outcome", value: "Beta · Rollout Halted" },
      ],
      sections: [
        {
          id: "ecosystem-scope",
          phase: "01",
          label: "Context & Exact Scope",
          heading: "Joining an active multi-sided ecosystem with clear boundaries",
          image: asset("helpi/02.png"),
          body: [
            "HELPI connects three groups: customers booking everyday help, helpers executing jobs on the move, and operations teams handling payments and disputes.",
            "Because HELPI already existed when I joined, my work spanned full ownership of the new Client App plus targeted workflow overhauls in the existing Helper App and Admin Portal.",
          ],
          highlights: [
            "Client App: Full design & prototyping (Rides, Courier, Home Services)",
            "Helper App: Multi-job & active navigation workflow only",
            "Admin Portal: Payment states & dispute resolution flow only",
          ],
        },
        {
          id: "onboarding-and-booking",
          phase: "02",
          label: "Complete Client Flows",
          heading: "Three distinct service journeys without cognitive overload",
          image: asset("helpi/04.png"),
          body: [
            "Instead of cramming Rides, Courier, and Home Services into one awkward form, each vertical follows its natural mental model: location -> ride check -> live tracking for Rides; pickup/dropoff overview -> package tracking for Courier; service selection -> cart -> address & slot -> payment for Home Services.",
            "Onboarding was stripped back so users could explore services immediately before committing account details.",
          ],
          highlights: [
            "Deferred onboarding friction",
            "Vertical-specific booking flows",
            "Dedicated reschedule & cancel recovery states",
          ],
        },
        {
          id: "helper-workflow",
          phase: "03",
          label: "Helper Field Workflow",
          heading: "Designing for speed and clarity while on the move",
          image: asset("helpi/05.png"),
          body: [
            "Helpers interact with the app outdoors, often between jobs. The multi-job workflow prioritizes unambiguous state transitions: job acceptance, live map navigation, arrival confirmation, active job progress, and completion.",
          ],
        },
        {
          id: "dispute-prevention",
          phase: "04",
          label: "Dispute Prevention",
          heading: "Solving 'he said, she said' before support gets called",
          image: asset("helpi/06.png"),
          body: [
            "Disputes typically centered on three questions: Did the helper arrive on time? When did work begin? Was the task actually completed?",
            "Introducing lightweight OTP arrival checks and completion sign-off created shared accountability for both sides without feeling bureaucratic.",
          ],
          highlights: [
            "OTP arrival confirmation",
            "Timestamped start/completion validation",
            "Reduced ambiguity for operations teams",
          ],
        },
        {
          id: "admin-payments",
          phase: "05",
          label: "Admin Payment Flows",
          heading: "Clear operational states for payments and escalations",
          image: asset("helpi/07.png"),
          body: [
            "Inside the existing Admin Portal, I structured payment management around explicit lifecycle statuses — pending, processing, completed, disputed, and cancelled — pairing each with clear approve, cancel, and resolve actions plus payment-method controls.",
          ],
        },
        {
          id: "honest-retrospective",
          phase: "06",
          label: "Looking Back (The Hard Lesson)",
          heading: "Why beta success didn't translate to production rollout",
          image: asset("helpi/10.png"),
          body: [
            "While stakeholders responded positively to the redesigned Client App in beta, the underlying product relied on an inherited Framework7 codebase. Translating custom interactions and multi-state flows into that stack proved slow and fragile to maintain, halting production rollout.",
            "Three lessons I now carry into every project: bring engineers into feasibility checks early, test the built experience (not just clickable prototypes), and evaluate maintainability whenever stepping into an existing product.",
          ],
          highlights: [
            "Feasibility checks before prototype lock-in",
            "Validate built code alongside Figma flows",
            "Design for maintainability in inherited stacks",
          ],
        },
      ],
    },
  },
  {
    id: "supertuff-menus",
    index: "03",
    title: "SuperTuff Menus",
    tagline: "Durable menus. A clearer path to purchase.",
    client: "SuperTuff Menus UK",
    year: "2024",
    isMostRecent: false,
    narrativeAngle: "Business-led",
    narrativeHook: "Translating specialist print manufacturing into clear buyer confidence.",
    status: "Live Storefront · Shopify",
    statusTone: "live",
    liveUrl: "https://supertuffmenus.com/",
    whyItsHere:
      "A shipped international client storefront showing how domain research and plain-spoken product education outperform technical jargon in B2B e-commerce.",
    exactRole:
      "UI/UX Designer — owned industry research, information architecture, product education visuals, Shopify storefront design, and multi-currency international ordering flows.",
    description:
      "Transforming a niche UK print manufacturer of washable, waterproof hospitality menus into an international Shopify storefront built around restaurant owners' real decisions.",
    image: asset("supertuffmenues/hero-stm.png"),
    secondaryImages: [asset("supertuffmenues/05.png"), asset("supertuffmenues/08.png")],
    accentColor: "#B91C1C",
    categories: ["E-commerce", "Product & Systems"],
    tags: [
      "Shopify",
      "Global E-commerce",
      "Product Education",
      "B2B Hospitality",
    ],
    featured: true,
    caseStudy: {
      role: "UI/UX Designer (Research, IA & Shopify Storefront)",
      timeline: "Client Project · 2024",
      liveUrl: "https://supertuffmenus.com/",
      services: [
        "E-commerce UX",
        "Domain Research",
        "Information Architecture",
        "Shopify Design",
        "International Commerce",
      ],
      intro:
        "SuperTuff Menus is a UK specialist manufacturing wipeable, washable, tear-resistant menus and coasters for restaurants worldwide. Restaurant owners aren't print engineers — they just want to know if a menu survives spilled sauce, fits their table, and ships in their currency. The storefront bridges specialist manufacturing and effortless purchasing.",
      tldr: {
        problem:
          "The product's true value lived inside complex print-production specs that hospitality buyers didn't understand, creating hesitation before ordering custom bulk runs.",
        researchAndShift:
          "Studying hospitality purchasing behavior shifted the hierarchy from 'how it's manufactured' to 'show it surviving real kitchen abuse first, compare Metric vs. US formats visually, and offer a low-friction free sample path.'",
        honestOutcome:
          "Shipped live on Shopify at supertuffmenus.com supporting global multi-currency ordering, sample requests, and tiered bulk quantities.",
      },
      rejectedIdeas: [
        {
          idea: "Leading product pages with technical polymer & printing terminology",
          whyRejected:
            "Hospitality owners care about washability, longevity, and cost-per-year — not substrate chemistry. We moved technical specs into accessible secondary blocks and led with visual proof ('Less manufacturing jargon, more \"that's what I need\"').",
        },
        {
          idea: "Text-only size tables for A4, A3, Letter, and Legal menus",
          whyRejected:
            "International buyers struggled to visualize raw millimeter/inch dimensions. Replaced abstract dimension rows with comparative Metric vs. US format illustrations showing relative size and orientation side by side.",
        },
      ],
      edgeCases: [
        "Regional sizing & currency mismatches: Explicitly separated Metric and US format guides and surfaced localized currency switching so overseas restaurants don't accidentally order the wrong standard.",
        "High-trust B2B first order: Added a clear 'Get a FREE sample' path directly in the hero and product journey so hesitant owners can physically wash-test a menu before placing a 200-unit bulk order.",
      ],
      highlightsSummary: [
        { label: "Platform", value: "Shopify (Live)" },
        { label: "Markets", value: "UK & Global" },
        { label: "Core Shift", value: "Show, Then Explain" },
      ],
      sections: [
        {
          id: "problem-and-research",
          phase: "01",
          label: "Understanding the Business",
          heading: "Designing for restaurant owners, not printing experts",
          image: asset("supertuffmenues/03.png"),
          body: [
            "Before touching wireframes, I studied the printing techniques, material durability, and competitive landscape behind washable menus.",
            "That research exposed the central gap: buyers couldn't tell why SuperTuff cost more than laminated paper until they saw it physically scrubbed under water.",
          ],
          highlights: [
            "Product education -> buyer confidence",
            "Demonstrate washability visually first",
            "Keep technical print specs available, not dominant",
          ],
        },
        {
          id: "visual-choice",
          phase: "02",
          label: "Make Choice Visual",
          heading: "Turning confusing menu formats into immediate visual clarity",
          image: asset("supertuffmenues/05.png"),
          body: [
            "Menu sizes, folds, and regional standards (Metric vs. US formats) create instant friction during B2B ordering. Organizing product architecture around use cases, tabletop context, and side-by-side size comparisons made choosing feel obvious.",
          ],
        },
        {
          id: "storefront-and-samples",
          phase: "03",
          label: "Path to Purchase",
          heading: "Tiered bulk ordering paired with low-friction sample requests",
          image: asset("supertuffmenues/07.png"),
          body: [
            "The storefront connects product films, clear tiered quantity pricing (10+ to 200+ units), tabletop range photography (menus + coasters), and a prominent sample request flow for first-time buyers.",
          ],
        },
        {
          id: "global-commerce",
          phase: "04",
          label: "Global Commerce",
          heading: "Multi-currency ordering built for international hospitality",
          image: asset("supertuffmenues/08.png"),
          body: [
            "Because restaurants order from the UK, Europe, Australia, and the US, multi-currency pricing, international shipping clarity, and localized checkout flows were treated as first-class UX requirements on Shopify.",
          ],
          highlights: [
            "Multi-currency storefront",
            "Clear tiered bulk pricing",
            "International shipping transparency",
          ],
        },
        {
          id: "decisions-and-takeaway",
          phase: "05",
          label: "Key Decisions & Takeaway",
          heading: "Understand the business before designing its storefront",
          image: asset("supertuffmenues/09.png"),
          body: [
            "SuperTuff Menus reinforced that great e-commerce design isn't about trendy layouts — it's about removing every ounce of buyer hesitation between 'what is this?' and 'add 100 to cart.'",
          ],
        },
      ],
    },
  },
  {
    id: "axlr8",
    index: "04",
    title: "AXLR8",
    tagline: "A more focused home for motorsport fans — beyond race day.",
    client: "Motorsport Media Concept",
    year: "2025",
    isMostRecent: false,
    narrativeAngle: "Product-led",
    narrativeHook: "Building a cohesive product identity, not just a race streaming UI.",
    status: "Independent Concept",
    statusTone: "concept",
    whyItsHere:
      "Shows my visual craft, brand-system thinking, and end-to-end mobile IA when exploring a passion domain (F1 & MotoGP) with zero corporate guardrails.",
    exactRole:
      "Solo Product & Brand Designer — owned concept strategy, visual identity, icon system, information architecture, onboarding, Pitstop community, Reader mode, and 22 presentation boards.",
    description:
      "A mobile product concept unifying Formula 1 and MotoGP race content, editorial stories, team personalization, and automotive culture into one high-adrenaline ecosystem.",
    image: asset("Axlr8/2.jpg"),
    secondaryImages: [asset("Axlr8/13.jpg"), asset("Axlr8/18.jpg")],
    accentColor: "#E11D48",
    categories: ["Concept & Brand", "Mobile UX"],
    tags: [
      "Visual Identity",
      "Mobile App Concept",
      "Editorial Reader",
      "Design System",
    ],
    featured: true,
    caseStudy: {
      mode: "presentation",
      role: "Solo UI/UX & Brand Designer",
      timeline: "Independent Concept · 2025",
      services: [
        "Product Concept",
        "Brand Identity",
        "Mobile UI Design",
        "Information Architecture",
        "Design System",
      ],
      intro:
        "A motorsport fan's obsession doesn't turn off when the checkered flag drops. AXLR8 explores how race streams, team updates, deep-dive journalism (Reader), and car-culture community threads (Pitstop) can share one unmistakable visual identity.",
      tldr: {
        problem:
          "Motorsport fans jump across five disconnected apps for live race context, long-form engineering breakdowns, team news, and car-culture discussions.",
        researchAndShift:
          "Mapping three distinct fan archetypes (casual weekend watcher, team loyalist, technical gearhead) led to team-first onboarding personalization and separating quick race feeds from calm long-form reading ('Reader') and community culture ('Pitstop').",
        honestOutcome:
          "Independent concept — explicitly not a shipped product. While boards document personas, IA, and visual system craft, real streaming rights, engineering feasibility, and live retention metrics are not claimed.",
      },
      rejectedIdeas: [
        {
          idea: "Treating motorsport like a generic dark-mode sports scoreboard",
          whyRejected:
            "Early visual explorations felt indistinguishable from standard football/cricket apps. Shifting to expressive kinetic typography, bold crimson telemetry accents, and dedicated editorial photography gave AXLR8 its own pulse.",
        },
      ],
      edgeCases: [
        "Off-weekend relevance: Designed 'Pitstop' (culture & community) and 'Reader' (long-form stories) so the app stays rewarding during two-week gaps between Grands Prix.",
        "Spoiler & preference control: Onboarding lets fans anchor favorite teams/series upfront so the home feed surfaces relevant categories immediately.",
      ],
      highlightsSummary: [
        { label: "Core Pillars", value: "Stream · Pitstop · Reader" },
        { label: "Presentation Boards", value: "22" },
        { label: "Status", value: "Independent Concept" },
      ],
      sections: [
        { id: "intro", phase: "01", label: "Introduction", image: asset("Axlr8/1.jpg") },
        { id: "hero", phase: "02", label: "Hero Showcase", image: asset("Axlr8/2.jpg") },
        { id: "idea", phase: "03", label: "The Idea", image: asset("Axlr8/3.jpg") },
        { id: "icon", phase: "04", label: "App Identity", image: asset("Axlr8/4.jpg") },
        { id: "process", phase: "05", label: "Design Process", image: asset("Axlr8/5.jpg") },
        { id: "personas", phase: "06", label: "Fan Perspectives", image: asset("Axlr8/6.jpg") },
        { id: "onboarding", phase: "07", label: "Onboarding", image: asset("Axlr8/7.jpg") },
        { id: "user-flow", phase: "08", label: "User Flow", image: asset("Axlr8/8.jpg") },
        { id: "auth", phase: "09", label: "Authentication", image: asset("Axlr8/9.jpg") },
        { id: "journey", phase: "10", label: "Customer Journey", image: asset("Axlr8/10.jpg") },
        { id: "early", phase: "11", label: "Early Exploration", image: asset("Axlr8/11.jpg") },
        { id: "prefs", phase: "12", label: "Preferences", image: asset("Axlr8/12.jpg") },
        { id: "home", phase: "13", label: "Main Experience", image: asset("Axlr8/13.jpg") },
        { id: "discovery", phase: "14", label: "Content Discovery", image: asset("Axlr8/14.jpg") },
        { id: "brand", phase: "15", label: "Artwork & Branding", image: asset("Axlr8/15.jpg") },
        { id: "pitstop", phase: "16", label: "Pitstop", image: asset("Axlr8/16.jpg") },
        { id: "reader", phase: "17", label: "Reader", image: asset("Axlr8/17.jpg") },
        { id: "system", phase: "18", label: "Design System", image: asset("Axlr8/18.jpg") },
        { id: "graphics", phase: "19", label: "App Graphics", image: asset("Axlr8/19.jpg") },
        { id: "profile", phase: "20", label: "Profile", image: asset("Axlr8/20.jpg") },
        { id: "identity", phase: "21", label: "Identity in the World", image: asset("Axlr8/21.jpg") },
        { id: "closing", phase: "22", label: "Closing Board", image: asset("Axlr8/22.jpg") },
      ],
    },
  },
  {
    id: "central-power",
    index: "05",
    title: "Central Power",
    tagline: "Untangling everyday utility bills and outage reports.",
    client: "Public Utility UX Redesign",
    year: "2024",
    isMostRecent: false,
    narrativeAngle: "Usability-led",
    narrativeHook: "Taking a frustrating monthly civic chore and making three core flows obvious.",
    status: "Passion Redesign · 2024",
    statusTone: "concept",
    whyItsHere:
      "Proof that good UX doesn't need flashy domains — fixing bill payment, service requests, and complaint tracking in a cluttered government utility app is where clarity counts most.",
    exactRole: "Solo UX/UI Designer — audited high-friction journeys and redesigned 3 core flows.",
    description:
      "A focused UX redesign of a state electricity board app targeting the three tasks citizens actually open it for: paying bills, requesting services, and tracking complaints.",
    image: asset("centralpower/Hero-CP.png"),
    secondaryImages: [asset("centralpower/02.png"), asset("centralpower/03.png")],
    accentColor: "#D97706",
    categories: ["Mobile UX", "Product & Systems"],
    tags: ["Civic UX", "UX Redesign", "Flow Simplification"],
    featured: false,
    caseStudy: {
      role: "Solo UX/UI Designer",
      timeline: "Passion Redesign · 2024",
      services: ["UX Audit", "Flow Redesign", "Information Architecture", "UI Design"],
      intro:
        "State electricity apps are used by millions every month, yet bury essential tasks under dense menus and cryptic labels. Instead of redesigning every obscure screen, I focused strictly on the three journeys people dread most: paying a bill, raising a service request, and tracking a power complaint.",
      tldr: {
        problem:
          "Fragmented navigation and information overload made basic monthly bill payments and outage complaints needlessly stressful.",
        researchAndShift:
          "Audited everyday task paths and stripped non-essential clutter so bill due status, quick pay, and complaint status live right on the first fold.",
        honestOutcome:
          "Independent passion redesign exploration — focused on practical flow clarity and civic accessibility.",
      },
      rejectedIdeas: [
        {
          idea: "Full visual rebrand of every government menu item",
          whyRejected:
            "Citizens open a utility app to pay a bill or report an outage in 60 seconds, not to admire a redesign of 40 rarely used forms. Scoping down to 3 high-frequency flows kept the work sharp.",
        },
      ],
      edgeCases: [
        "Complaint tracking anxiety: Added clear ticket stages (Logged -> Assigned -> Crew En Route -> Resolved) so users aren't left guessing after submitting an outage.",
      ],
      highlightsSummary: [
        { label: "Flows Redesigned", value: "3 Core" },
        { label: "Focus", value: "Civic Usability" },
        { label: "Type", value: "Passion Redesign" },
      ],
      sections: [
        {
          id: "problems",
          phase: "01",
          label: "Identifying Friction",
          heading: "Where everyday utility tasks break down",
          image: asset("centralpower/02.png"),
          body: [
            "Rather than boiling the ocean, I pinpointed friction across bill payment, service discovery, and complaint status tracking — the journeys citizens touch most frequently.",
          ],
          highlights: [
            "Complex multi-level menus",
            "Low service discoverability",
            "Fragmented payment & ticket tracking",
          ],
        },
        {
          id: "flows",
          phase: "02",
          label: "Rethinking Flows",
          heading: "Direct paths from intent to resolution",
          image: asset("centralpower/03.png"),
          body: [
            "Restructured bill payment, service requests, and complaint tracking to remove redundant steps and surface status transparently.",
          ],
        },
        {
          id: "interface",
          phase: "03",
          label: "Clarity in UI",
          heading: "Readable hierarchy for every age group",
          image: asset("centralpower/04.png"),
          body: [
            "Prioritized high-contrast typography, generous tap targets, and unmistakable confirmation feedback across every step.",
          ],
        },
        {
          id: "reflection",
          phase: "04",
          label: "Reflection",
          heading: "High-impact UX hides in unglamorous tools",
          image: asset("centralpower/06.png"),
          body: [
            "Civic utilities remind you that clarity, patience, and honest hierarchy beat decorative UI every single time.",
          ],
        },
      ],
    },
  },
];
