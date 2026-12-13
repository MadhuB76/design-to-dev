/**
 * Four Authentic Case Studies ported verbatim from `madhuux.vercel.app` (`MadhuB76/Designer`).
 * - #01 Flagship: XLR8 (`/projects/xlr8`)
 * - #02: SuperTuff Menus (`/projects/supertuffmenus`)
 * - #03: HELPI (`/projects/helpi`)
 * - #04: Ledger (`/projects/ledger`)
 * All images point directly to the exact authentic exports downloaded into `public/images/projects/`.
 */

export const categories = [
  "All",
  "Flagship Concept",
  "E-Commerce & Brand",
  "Multi-Role UX",
  "Product & Systems",
];

export const projects = [
  {
    id: "xlr8",
    aliases: ["axlr8"],
    index: "01",
    number: "01",
    isFlagship: true,
    title: "XLR8",
    shortLabel: "Motorsport streaming concept",
    category: "Flagship Concept",
    theme: "motorsport",
    tagline: "A more focused home for motorsport fans.",
    headline: "A more focused home for motorsport fans.",
    client: "Independent Product Concept",
    narrativeAngle: "Flagship Concept",
    status: "Independent concept · Not a launched service",
    statusTone: "concept",
    scope: "F1 & MotoGP mobile concept",
    exactRole:
      "UI/UX concept design, brand exploration, information architecture, mobile interface design, and the supporting visual system.",
    summary:
      "A motorsport streaming concept for F1 and MotoGP fans, bringing race content, Pitstop, Reader, and the viewing experience into one focused mobile product.",
    // Exact authentic madhuux.vercel.app proof imagery
    image: "/images/projects/xlr8/xlr8-02.webp",
    secondaryImages: [
      "/images/projects/xlr8/xlr8-13.webp",
      "/images/projects/xlr8/xlr8-16.webp",
    ],
    accentColor: "#d90000",
    categories: ["Flagship Concept"],
    tags: [
      "Flagship Concept",
      "UI/UX · Visual Identity",
      "Information Architecture",
      "Mobile UX",
    ],
    intro:
      "xlr8 is a motorsport media concept for Formula 1 and MotoGP fans. Its scope spans race content, team updates, automotive culture, and the moments around a race weekend.",
    challenge:
      "A fan’s interest extends beyond the race itself. The concept connects discovery, viewing, reading, and community-oriented content within one mobile destination.",
    contributionText:
      "UI/UX concept design, brand exploration, information architecture, mobile interface design, and the supporting visual system.",
    priorities: [
      {
        title: "Make discovery immediate",
        text: "Give relevant motorsport content a focused entry point on mobile.",
      },
      {
        title: "Give content a hierarchy",
        text: "Make different kinds of race content distinguishable where those categories belong to the concept.",
      },
      {
        title: "Keep viewing focused",
        text: "Give playback and its supporting information enough room on a compact screen.",
      },
    ],
    decisions: [
      {
        title: "Discovery before playback",
        text: "The home, category, and search experiences give fans several ways to find content before entering a focused viewing experience.",
      },
      {
        title: "Different formats, one identity",
        text: "Pitstop, Reader, and the core mobile screens share a motorsport visual vocabulary while supporting different content formats.",
      },
    ],
    constraint:
      "This remains a concept. Presentation material documents personas and UX exploration, but research methods, streaming rights, technical feasibility, and measured outcomes are not independently established here.",
    outcome:
      "The concept includes onboarding, content discovery, a home experience, Pitstop, Reader, profile screens, and a supporting design system.",
    reflection:
      "A motorsport identity can bring energy to a product, while a consistent content structure connects each part of the experience.",
  },
  {
    id: "supertuffmenus",
    aliases: ["supertuff-menus"],
    index: "02",
    number: "02",
    isFlagship: false,
    title: "SuperTuff Menus",
    shortLabel: "Hospitality / Shopify storefront",
    category: "E-Commerce & Brand",
    theme: "commerce",
    liveUrl: "https://supertuffmenus.com/",
    tagline: "Durable menus. A clearer path to purchase.",
    headline: "Durable menus. A clearer path to purchase.",
    client: "SuperTuff Menus",
    narrativeAngle: "Shipped Commerce",
    status: "Shipped Live · Shopify Storefront",
    statusTone: "live",
    scope: "Shopify storefront · Product education · International ordering",
    exactRole:
      "UI/UX design spanning product education, information architecture, the Shopify storefront, and the international ordering experience.",
    summary:
      "Turning specialist washable-menu printing into a clear Shopify shopping experience for hospitality businesses.",
    // Exact authentic madhuux.vercel.app proof imagery
    image: "/images/projects/supertuffmenus/restaurant-menus.webp",
    coverImage: "/images/projects/original/supertuffmenus-cover.webp",
    coverWidth: 1536,
    coverHeight: 1024,
    secondaryImages: [
      "/images/projects/original/supertuffmenus-cover.webp",
      "/images/projects/supertuffmenus/round-coasters.webp",
    ],
    accentColor: "#a62f2b",
    categories: ["E-Commerce & Brand"],
    tags: [
      "UI/UX · E-Commerce",
      "Shopify",
      "Product Clarity",
      "Hospitality Printing",
    ],
    intro:
      "Supertuffmenus is a UK printing business specializing in durable, washable menus for hospitality. The Shopify project translates a technical manufacturing offering into an understandable shopping experience for international customers.",
    challenge:
      "Restaurant owners need to understand durability, washability, formats, and ordering requirements without becoming printing experts. The challenge was to explain a specialist product through the decisions customers actually need to make.",
    contributionText:
      "UI/UX design spanning product education, information architecture, the Shopify storefront, and the international ordering experience.",
    priorities: [
      {
        title: "Benefits before terminology",
        text: "Introduce durability, washability, and hospitality use cases before explaining the manufacturing process.",
      },
      {
        title: "Confidence through samples",
        text: "Give sample ordering and product information a clear place in the journey so buyers can evaluate materials.",
      },
      {
        title: "A global purchasing context",
        text: "Bring currency, destination, and ordering information into the shopping experience.",
      },
    ],
    decisions: [
      {
        title: "Translate the technical detail",
        text: "Organize the product story around customer benefits while leaving specifications available for closer inspection.",
      },
      {
        title: "Support evaluation before commitment",
        text: "Treat samples, trust signals, and product details as connected steps in the purchasing journey.",
      },
    ],
    constraint:
      "Product education has to stay useful without overwhelming the purchasing journey. Shopify provides the commerce foundation while currency, destination, and ordering requirements add international context.",
    outcome:
      "The Shopify experience connects product education, product discovery, sample ordering, and international commerce.",
    reflection:
      "Understanding a business comes before designing its storefront. Here, the product story begins with what matters to a restaurant owner.",
  },
  {
    id: "helpi",
    aliases: [],
    index: "03",
    number: "03",
    isFlagship: false,
    title: "HELPI",
    shortLabel: "Client app & selected service workflows",
    category: "Multi-Role UX",
    theme: "service",
    tagline: "A new client experience within an existing service.",
    headline: "A new client experience within an existing service.",
    client: "HELPI Multi-Role Service Platform",
    narrativeAngle: "Multi-Role UX",
    status: "Beta tested · Unsuccessful production rollout",
    statusTone: "beta",
    scope: "Client app · Helper multi-job workflow · Admin payments",
    exactRole:
      "Client app: complete design and prototyping. Helper app: multi-job workflow. Admin portal: payment-related flow. The wider Helper and Admin applications predated my involvement and were not entirely my design work.",
    summary:
      "Designing and prototyping the Client app, alongside the Helper multi-job workflow and Admin payment flow in an existing service product.",
    // Exact authentic madhuux.vercel.app proof imagery
    image: "/images/projects/original/helpi-cover.webp",
    secondaryImages: [
      "/images/projects/helpi/admin-pending.webp",
      "/images/projects/helpi/client-home.webp",
    ],
    accentColor: "#541483",
    categories: ["Multi-Role UX"],
    tags: [
      "Client App UX",
      "Helper Multi-Job",
      "Admin Payments",
      "Honest Outcome",
    ],
    intro:
      "I joined HELPI after the product was already in use. I owned the Client application’s design and prototyping, the Helper application’s multi-job workflow, and the payment-related flow in the Admin portal.",
    challenge:
      "The assignment combined a complete Client app design with focused changes to two existing applications. Each area needed to fit its role in the service while working within the inherited implementation.",
    contributionText:
      "Client app: complete design and prototyping. Helper app: multi-job workflow. Admin portal: payment-related flow. The wider Helper and Admin applications predated my involvement and were not entirely my design work.",
    priorities: [
      {
        title: "Client app / complete design",
        text: "Design and prototype the Client application across rides, courier deliveries, and home-service bookings.",
      },
      {
        title: "Helper / multi-job workflow",
        text: "Design the multi-job workflow within the existing Helper application.",
      },
      {
        title: "Admin / payment flow",
        text: "Design the payment-related flow within the existing Admin portal.",
      },
    ],
    decisions: [
      {
        title: "The complete Client journey",
        text: "My Client app responsibility covered design and prototyping, including the supporting states around a request and booking.",
      },
      {
        title: "Changes within an existing service",
        text: "The Helper and Admin contributions were focused workflows within applications that already existed.",
      },
    ],
    constraint:
      "The product used an inherited Framework7 implementation. After beta testing, constraints in that implementation made the required changes difficult to deliver and maintain. This describes the experience of this project, rather than a general assessment of the framework.",
    outcome:
      "The project reached beta testing, but its production rollout was unsuccessful. The client responded positively to the Client app’s design and direction. That feedback does not establish measured usability improvements or business results.",
    reflection:
      "This project reinforced the importance of aligning design with implementation feasibility early, testing critical flows in the built product, and planning for changes after delivery.",
  },
  {
    id: "ledger",
    aliases: [],
    index: "04",
    number: "04",
    isFlagship: false,
    title: "Ledger",
    shortLabel: "In-house financial management",
    category: "Product & Systems",
    theme: "records",
    tagline: "Every entry belongs to a bigger picture.",
    headline: "Every entry belongs to a bigger picture.",
    client: "In-House Financial Platform",
    narrativeAngle: "Systems + Front-End",
    status: "In-house beta · Ongoing development",
    statusTone: "active",
    scope: "Mobile app · Financial workflows · Access controls",
    exactRole:
      "UI/UX design and front-end development, with information architecture and app design for the financial management system.",
    summary:
      "An in-house financial management product, currently in beta and active development, connecting accounts, entities, transactions, and allocations.",
    // Exact authentic madhuux.vercel.app proof imagery
    image: "/images/projects/ledger/ledger-thumbnail.webp",
    secondaryImages: [
      "/images/projects/original/ledger-structure.webp",
      "/images/projects/ledger/split.webp",
    ],
    accentColor: "#2055cf",
    categories: ["Product & Systems"],
    tags: [
      "UI/UX · Systems IA",
      "Financial Workflows",
      "Access Controls",
      "Front-End Dev",
    ],
    intro:
      "Ledger is an in-house financial management product that we are currently developing in beta. The mobile designs connect personal and business contexts with accounts, entities, transaction entry, allocation, and access controls.",
    challenge:
      "As financial activity spans more entities, accounts, currencies, and stakeholders, isolated records lose their context. The design needs to communicate relationships and responsibilities as well as individual transactions.",
    contributionText:
      "UI/UX design and front-end development, with information architecture and app design for the financial management system.",
    priorities: [
      {
        title: "A financial hierarchy",
        text: "Connect entities, accounts, transactions, categories, and allocations through predictable information layers.",
      },
      {
        title: "Permissions in context",
        text: "Relate visibility and editing rights to each stakeholder’s responsibility.",
      },
      {
        title: "Clear financial boundaries",
        text: "Separate personal and business contexts while supporting transaction splits and allocations.",
      },
    ],
    decisions: [
      {
        title: "Separate financial contexts",
        text: "Personal and business separation and entity-based organization establish where a transaction belongs.",
      },
      {
        title: "Make allocations explicit",
        text: "Split management connects a transaction to its allocations rather than treating the total as the whole story.",
      },
    ],
    constraint:
      "Ledger is an in-house beta under active development. The screens document design work in progress; feature availability and implementation may change as the product develops.",
    outcome:
      "The current design covers personal and business views, accounts and entities, manual and imported transactions, allocation and split controls, and administrative settings. The product remains in beta; there are no measured usability or business outcomes presented here.",
    reflection:
      "The ongoing design focus is to keep financial relationships understandable: where a transaction belongs, what remains unallocated, and who has access. These questions continue to guide the work as the beta evolves.",
  },
];

export function findProjectBySlug(slug) {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return projects.find(
    (p) => p.id === normalized || (p.aliases && p.aliases.includes(normalized)),
  );
}
