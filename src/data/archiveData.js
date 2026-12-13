import meDoodle from "../assets/medoodle.svg";
import comingSoonSvg from "../assets/Coming Soon.svg";
import absoluteCinemaSvg from "../assets/Absolute Cinema.svg";
import experienceSvg from "../assets/Experience.svg";
import projectsSvg from "../assets/Projects!.svg";
import researchSvg from "../assets/Research.svg";
import uiDesignSvg from "../assets/UI Design.svg";
import testingSvg from "../assets/Testing.svg";

import madhuDoodleChar from "../assets/stickers/madhu-doodle-char.png";
import madhuDoodleWave from "../assets/stickers/madhu-doodle-wave.png";
import inkCat from "../assets/stickers/ink-cat.png";

export const profile = {
  name: "Madhu Bavireddy",
  shortName: "Madhu",
  role: "Product & Systems UI/UX Designer",
  location: "India",
  born: "2002",
  specialty:
    "Multi-role product ecosystems, financial workflows, and hospitality e-commerce.",
  mantra: "Designing sense from curious chaos.",
  doodle: meDoodle,
  inkCat,
  calendarUrl: "https://calendar.app.google/4ctoyvaUetWurVdn8",
  socials: [
    {
      label: "LinkedIn",
      handle: "madhu-bavireddy",
      url: "https://www.linkedin.com/in/madhu-bavireddy/",
    },
    {
      label: "Behance",
      handle: "MadhuBavireddy76",
      url: "https://www.behance.net/MadhuBavireddy76",
    },
    {
      label: "Instagram",
      handle: "@madhu.bavireddy",
      url: "https://www.instagram.com/madhu.bavireddy/",
    },
    {
      label: "X",
      handle: "@BavireddyM34094",
      url: "https://x.com/BavireddyM34094",
    },
  ],
};

export const sketchbookItems = [
  {
    id: "sk-01",
    code: "SK.01",
    title: "Self-Portrait Doodle & Quirky Chaos",
    medium: "Digital ink · Vector doodle",
    year: "2025",
    image: meDoodle,
    bg: "#E65027",
    isSvg: true,
    note: "Started as a margin sketch while thinking about how little personality most designer bios have.",
  },
  {
    id: "sk-02",
    code: "SK.02",
    title: "Curious Designer Doodle Character",
    medium: "2D Stylized Doodle · Ink & Terracotta",
    year: "2026",
    image: madhuDoodleChar,
    bg: "#F3EFE6",
    isSvg: true,
    note: "Cross-legged with a stylus, pocket notebook, and hot mug — how most evenings look.",
  },
  {
    id: "sk-03",
    code: "SK.03",
    title: "Lemon Tea Break Mascot",
    medium: "2D Stylized Doodle · Ink & Terracotta",
    year: "2026",
    image: madhuDoodleWave,
    bg: "#EAE3D5",
    isSvg: true,
    note: "Fueled by hot lemon tea during 2 AM spacing audits.",
  },
  {
    id: "sk-04",
    code: "SK.04",
    title: "Something's Cooking (Lab Doodle)",
    medium: "Line art · Experimental Lab",
    year: "2025",
    image: comingSoonSvg,
    bg: "#FCF9F2",
    isSvg: true,
    note: "Half-baked concepts deserve shelf space too.",
  },
  {
    id: "sk-05",
    code: "SK.05",
    title: "Absolute Cinema",
    medium: "Quick reaction doodle · SVG",
    year: "2025",
    image: absoluteCinemaSvg,
    bg: "#ECE3D2",
    isSvg: true,
    note: "Every great product chat starts like a good film pitch.",
  },
  {
    id: "sk-06",
    code: "SK.06",
    title: "Projects! Sticker Stamp",
    medium: "Hand-lettered badge · SVG",
    year: "2025",
    image: projectsSvg,
    bg: "#FCF9F2",
    isSvg: true,
    note: "Drawn to break the solemnity of 'Selected Work' headers.",
  },
];

export const vinylTracks = [
  {
    id: "tr-01",
    number: "A1",
    title: "Feather / Modal Soul",
    artist: "Nujabes",
    album: "Modal Soul · 2005",
    bpm: "92 BPM",
    duration: "04:18",
    color: "#E55333",
    sleeveAccent: "#171513",
    moodNote: "My undefeated 1:30 AM soundtrack for untangling messy information architecture.",
    chordFreqs: [220, 261.63, 329.63, 392.0],
  },
  {
    id: "tr-02",
    number: "A2",
    title: "Let It Happen",
    artist: "Tame Impala",
    album: "Currents · 2015",
    bpm: "108 BPM",
    duration: "05:04",
    color: "#45B2A7",
    sleeveAccent: "#221429",
    moodNote: "Heavy synths that make building design tokens feel like a Formula 1 qualifying lap.",
    chordFreqs: [196.0, 246.94, 293.66, 369.99],
  },
  {
    id: "tr-03",
    number: "B1",
    title: "cold/mess",
    artist: "Prateek Kuhad",
    album: "cold/mess · 2018",
    bpm: "84 BPM",
    duration: "03:49",
    color: "#D9BF93",
    sleeveAccent: "#583E26",
    moodNote: "Quiet acoustic loops for sketching half-formed ideas on paper with zero tabs open.",
    chordFreqs: [174.61, 220.0, 261.63, 329.63],
  },
  {
    id: "tr-04",
    number: "B2",
    title: "Instant Crush",
    artist: "Daft Punk",
    album: "RAM · 2013",
    bpm: "118 BPM",
    duration: "04:36",
    color: "#6366F1",
    sleeveAccent: "#141312",
    moodNote: "Robotic precision, warm human groove — basically how good software should feel.",
    chordFreqs: [246.94, 293.66, 369.99, 440.0],
  },
];

export const readingCorner = [
  {
    id: "bk-01",
    spineTitle: "Everyday Things",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    category: "Systems & Affordances",
    spineColor: "#E55333",
    textColor: "#FCF9F2",
    heightClass: "h-56",
    quote:
      "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible.",
    marginNote: "Think about this every single time I open a clunky utility app.",
  },
  {
    id: "bk-02",
    spineTitle: "Steal Like an Artist",
    title: "Steal Like an Artist",
    author: "Austin Kleon",
    category: "Creative Sketchbook",
    spineColor: "#171513",
    textColor: "#FCF9F2",
    heightClass: "h-52",
    quote:
      "Keep a swipe file. Collect what sparks curiosity, remix your obsessions, and let your side tangents feed your real work.",
    marginNote: "Literally why this site feels like a lived-in sketchbook first.",
  },
  {
    id: "bk-03",
    spineTitle: "The Way of Kings",
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    category: "Fantasy Worlds",
    spineColor: "#2C4C63",
    textColor: "#F6F0E4",
    heightClass: "h-64",
    quote:
      "Journey before destination. Life before death. Strength before weakness.",
    marginNote: "Hard magic systems and design systems run on the same rule: consistency builds trust.",
  },
  {
    id: "bk-04",
    spineTitle: "Grid Systems",
    title: "Grid Systems in Graphic Design",
    author: "Josef Müller-Brockmann",
    category: "Swiss Typography",
    spineColor: "#D9BF93",
    textColor: "#171513",
    heightClass: "h-60",
    quote:
      "The grid system is an aid, not a guarantee. Each designer can look for a solution appropriate to his personal style.",
    marginNote: "Learn the grid strictly so you know exactly where to draw a cat across it.",
  },
  {
    id: "bk-05",
    spineTitle: "Refactoring UI",
    title: "Refactoring UI",
    author: "Adam Wathan & Steve Schoger",
    category: "Interface Craft",
    spineColor: "#45B2A7",
    textColor: "#171513",
    heightClass: "h-54",
    quote:
      "Start with a feature, not a layout. You don't know what navigation you need until you've designed what people actually came to do.",
    marginNote: "Saved me hundred hours on Ledger's split-transaction sheet.",
  },
  {
    id: "bk-06",
    spineTitle: "Creativity, Inc.",
    title: "Creativity, Inc.",
    author: "Ed Catmull",
    category: "Candor & Iteration",
    spineColor: "#8F2D1E",
    textColor: "#FCF9F2",
    heightClass: "h-58",
    quote:
      "Early on, all of our movies suck. Candor is the only way to move from a clumsy rough cut to something alive.",
    marginNote: "First drafts are supposed to be ugly — iterate without ego.",
  },
];

export const randomThoughts = [
  {
    id: "th-01",
    code: "NOTE #14",
    date: "2:14 AM",
    title: "Nested corners are quiet hospitality.",
    expanded:
      "Outer radius equals inner radius plus padding. When that rhythm breaks, users may never name it, but they feel the friction.",
    tag: "Craft",
  },
  {
    id: "th-02",
    code: "NOTE #21",
    date: "POST-BETA",
    title: "Portfolios hide the bad journeys — where all the real learning lives.",
    expanded:
      "Talking honestly about legacy engineering constraints and rejected ideas shows ten times more craft than fabricated metrics.",
    tag: "Honesty",
  },
  {
    id: "th-03",
    code: "NOTE #29",
    date: "LEMON TEA",
    title: "Visual chaos ≠ usability chaos.",
    expanded:
      "Play with personality, doodles, and textures — keep project discovery and contact dead simple.",
    tag: "Systems",
  },
];

export const noticesItems = [
  {
    id: "obs-01",
    code: "OBS.01",
    title: "Ink Chaos Walking Across Print Columns",
    location: "Desk Study",
    image: inkCat,
    isSvg: true,
    caption: "Strict editorial lines underneath, loose brush-pen energy walking straight across them.",
  },
];

export const experienceHistory = [
  {
    company: "Sugarinc Network Solutions Pvt. Ltd.",
    role: "UX/UI Designer",
    duration: "Mar 2025 — Present",
    link: "https://zerodigital.co/",
    highlights: [
      "Crafting intuitive web and mobile products from early wireframes through interactive prototypes and engineering handoff.",
      "Leading multi-role product flows and partnering directly with developers so specs stay feasible in production.",
      "Running iterative design reviews aligning client goals, real user workflows, and technical constraints.",
    ],
  },
  {
    company: "Codetta Digital",
    role: "UX/UI & Graphic Designer",
    duration: "Nov 2023 — May 2024",
    link: "https://www.codetta.digital/",
    highlights: [
      "Dual role spanning UX/UI design, brand graphics, and client visual identities.",
      "Designed and shipped responsive Shopify storefronts (including SuperTuff Menus) from research through live build.",
      "Collaborated directly with founders to clarify technical products into clear buyer journeys.",
    ],
  },
];
