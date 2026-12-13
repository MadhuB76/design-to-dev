import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import madhuSketchDesigner from "../../assets/stickers/madhu-hero-sketch.png";
import madhuSketchArtist from "../../assets/stickers/madhu-sketch-artist.png";
import madhuSketchSolver from "../../assets/stickers/madhu-sketch-solver.png";
import madhuSketchFitness from "../../assets/stickers/madhu-sketch-fitness.png";
import madhuSketchCook from "../../assets/stickers/madhu-sketch-cook.png";

/**
 * Bespoke hand-drawn representational ink elements embedded directly inside
 * each giant Cabin Sketch background title.
 */
function CustomGlyph({ kind }) {
  // Hand-drawn sharpened wooden pencil forming the "I" in ARTIST
  if (kind === "pencil") {
    return (
      <svg
        viewBox="0 0 64 150"
        className="inline-block h-[0.86em] w-auto align-baseline -mb-[0.06em] rotate-[6deg] translate-x-1"
        fill="none"
        aria-hidden="true"
      >
        {/* Graphite tip */}
        <path d="M32 6 L24 24 L40 24 Z" fill="#151311" />
        {/* Wooden sharpened cone */}
        <path
          d="M24 24 L16 44 L48 44 L40 24 Z"
          fill="#FAF7F0"
          stroke="#151311"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path d="M24 24 Q32 30 40 24" stroke="#151311" strokeWidth="2.4" />
        {/* Main hexagonal pencil shaft */}
        <path
          d="M16 44 L16 118 L48 118 L48 44 Z"
          fill="#FAF7F0"
          stroke="#151311"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Facet lines + hand crosshatch shading */}
        <line x1="27" y1="44" x2="27" y2="118" stroke="#151311" strokeWidth="2.8" />
        <line x1="38" y1="44" x2="38" y2="118" stroke="#151311" strokeWidth="2.8" />
        <path
          d="M39 54 L47 48 M39 66 L47 60 M39 78 L47 72 M39 90 L47 84 M39 102 L47 96 M39 112 L47 106"
          stroke="#151311"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Metal ferrule */}
        <rect
          x="15"
          y="118"
          width="34"
          height="11"
          fill="#151311"
          rx="1.5"
        />
        <line x1="18" y1="123.5" x2="46" y2="123.5" stroke="#FAF7F0" strokeWidth="2" />
        {/* Terracotta eraser cap */}
        <path
          d="M16 129 L48 129 L48 139 C48 144, 43 146, 32 146 C21 146, 16 144, 16 139 Z"
          fill="#E65027"
          stroke="#151311"
          strokeWidth="3.8"
        />
        {/* Tiny sketch sparks beside tip */}
        <path
          d="M12 16 L4 11 M52 16 L60 11"
          stroke="#E65027"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Hand-drawn sunny-side-up omelet forming the second "O" in COOKING
  if (kind === "omelet") {
    return (
      <svg
        viewBox="0 0 120 130"
        className="inline-block h-[0.82em] w-auto align-baseline -mb-[0.06em]"
        fill="none"
        aria-hidden="true"
      >
        {/* Organic wavy hand-sketched egg-white outer contour */}
        <path
          d="M58 10 C82 7, 106 20, 111 46 C115 66, 108 82, 106 96 C103 114, 82 124, 58 122 C35 120, 12 114, 9 91 C6 72, 12 56, 15 39 C19 19, 36 13, 58 10 Z"
          fill="#FAF7F0"
          stroke="#151311"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Subtle inner sketch double-line & crispy edge ticks */}
        <path
          d="M22 44 C20 62, 16 74, 20 90 C23 105, 40 112, 60 113"
          stroke="#151311"
          strokeWidth="2.2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Rich terracotta-amber sunny-side-up yolk */}
        <circle
          cx="62"
          cy="66"
          r="26"
          fill="#E65027"
          stroke="#151311"
          strokeWidth="4.4"
        />
        {/* Warm golden inner rim on yolk */}
        <circle cx="62" cy="66" r="19" fill="#F27D32" opacity="0.55" />
        {/* Glossy yolk highlight */}
        <path
          d="M50 56 C53 50, 61 48, 67 51"
          stroke="#FAF7F0"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle cx="48" cy="64" r="2.6" fill="#FAF7F0" />
      </svg>
    );
  }

  // Hand-drawn 3x3 puzzle/Rubik's cube tile emblem forming "O" in SOLVER
  if (kind === "puzzleO") {
    return (
      <svg
        viewBox="0 0 116 124"
        className="inline-block h-[0.78em] w-auto align-baseline -mb-[0.04em] -rotate-2"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="10"
          width="96"
          height="104"
          rx="18"
          fill="#FAF7F0"
          stroke="#151311"
          strokeWidth="5.2"
        />
        {/* 3x3 puzzle tiles */}
        <rect x="16" y="16" width="26" height="28" rx="4" fill="#E65027" stroke="#151311" strokeWidth="3" />
        <rect x="45" y="16" width="26" height="28" rx="4" fill="#FAF7F0" stroke="#151311" strokeWidth="3" />
        <rect x="74" y="16" width="26" height="28" rx="4" fill="#151311" stroke="#151311" strokeWidth="3" />

        <rect x="16" y="48" width="26" height="28" rx="4" fill="#151311" stroke="#151311" strokeWidth="3" />
        <rect x="45" y="48" width="26" height="28" rx="4" fill="#E65027" stroke="#151311" strokeWidth="3" />
        <rect x="74" y="48" width="26" height="28" rx="4" fill="#FAF7F0" stroke="#151311" strokeWidth="3" />

        <rect x="16" y="80" width="26" height="28" rx="4" fill="#FAF7F0" stroke="#151311" strokeWidth="3" />
        <rect x="45" y="80" width="26" height="28" rx="4" fill="#151311" stroke="#151311" strokeWidth="3" />
        <rect x="74" y="80" width="26" height="28" rx="4" fill="#E65027" stroke="#151311" strokeWidth="3" />
      </svg>
    );
  }

  // Hand-drawn vertical iron dumbbell forming "I" in FITNESS
  if (kind === "dumbbellI") {
    return (
      <svg
        viewBox="0 0 84 150"
        className="inline-block h-[0.84em] w-auto align-baseline -mb-[0.05em] -rotate-2"
        fill="none"
        aria-hidden="true"
      >
        {/* Top iron plates */}
        <rect x="20" y="8" width="44" height="12" rx="4" fill="#151311" />
        <rect
          x="10"
          y="20"
          width="64"
          height="20"
          rx="5"
          fill="#E65027"
          stroke="#151311"
          strokeWidth="4.2"
        />
        {/* Knurled vertical iron bar */}
        <rect
          x="33"
          y="40"
          width="18"
          height="70"
          fill="#FAF7F0"
          stroke="#151311"
          strokeWidth="4"
        />
        <path
          d="M35 52 L49 58 M35 64 L49 70 M35 76 L49 82 M35 88 L49 94 M35 98 L49 104"
          stroke="#151311"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Bottom iron plates */}
        <rect
          x="10"
          y="110"
          width="64"
          height="20"
          rx="5"
          fill="#E65027"
          stroke="#151311"
          strokeWidth="4.2"
        />
        <rect x="20" y="130" width="44" height="12" rx="4" fill="#151311" />
      </svg>
    );
  }

  return null;
}

/**
 * 5 Synced Timed Hero States (same unified hand-drawn pen-and-ink sketch style):
 * 1. DESIGNER       — stylus & headphones (selection frame + pen nib in title)
 * 2. ARTIST         — seated at desk drawing visible artwork (pencil as "I" in ARTIST)
 * 3. PROBLEM SOLVER — twisting 3x3 Rubik's cube (3x3 puzzle cube as "O" in SOLVER)
 * 4. FITNESS        — curling iron dumbbell + towel (iron dumbbell as "I" in FITNESS)
 * 5. COOKING        — apron, skillet & spoon (empty first "O", omelet second "O" in COOKING)
 */
const HERO_STATES = [
  {
    id: "designer",
    kicker: "Product & UI/UX Designer",
    headlineTop: "Designing Clear Systems",
    headlineAccent: "& Thoughtful Interfaces",
    bio: "Turning messy product puzzles into calm, scalable digital products built to survive real code.",
    tags: ["UI/UX", "Workflows", "Front-End"],
    image: madhuSketchDesigner,
    alt: "Hand-drawn ink sketch of Madhu as a designer holding a stylus pen with headphones around his neck",
    lines: [
      [
        { char: "D", cls: "text-espresso -translate-y-2 sm:-translate-y-4 -rotate-2" },
        { char: "E", cls: "text-terracotta translate-y-2 sm:translate-y-3 rotate-1" },
        { char: "S", cls: "portfolio-outline-stroke -translate-y-1 sm:-translate-y-2", frameBox: true },
        { char: "I", cls: "text-espresso translate-y-2 sm:translate-y-3", penNib: true },
        { char: "G", cls: "portfolio-outline-terracotta -translate-y-2 sm:-translate-y-3 rotate-2" },
        { char: "N", cls: "text-espresso translate-y-1 sm:translate-y-2 -rotate-1" },
        { char: "E", cls: "text-terracotta -translate-y-2 sm:-translate-y-3 rotate-1" },
        { char: "R", cls: "text-espresso translate-y-2 sm:translate-y-3 -rotate-2" },
      ],
    ],
  },
  {
    id: "artist",
    kicker: "Sketchbook & Visual Craft",
    headlineTop: "Every Great Flow",
    headlineAccent: "Starts On Paper",
    bio: "0.5mm fineliner sketches, portrait studies, and rough thumbnails before ever opening a screen.",
    tags: ["Sketching", "Line Art", "Storyboards"],
    image: madhuSketchArtist,
    alt: "Hand-drawn ink sketch of Madhu holding a wooden drawing plank and sketching an ancient stone archway ruin and mountain landscape",
    lines: [
      [
        { char: "A", cls: "text-terracotta -translate-y-2 sm:-translate-y-3 -rotate-2" },
        { char: "R", cls: "text-espresso translate-y-2 sm:translate-y-3 rotate-1" },
        { char: "T", cls: "portfolio-outline-stroke -translate-y-2 sm:-translate-y-4 -rotate-1" },
        { char: "I", cls: "-translate-y-1 sm:-translate-y-2", glyph: "pencil" },
        { char: "S", cls: "text-terracotta -translate-y-1 sm:-translate-y-3 rotate-2" },
        { char: "T", cls: "portfolio-outline-terracotta translate-y-2 sm:translate-y-3 -rotate-2" },
      ],
    ],
  },
  {
    id: "solver",
    kicker: "Multi-Role Systems & Edge Cases",
    headlineTop: "Untangling Messy Flows",
    headlineAccent: "Into Calm Clarity",
    bio: "Mapping edge cases, questioning assumptions early, and untwisting complex workflows piece by piece.",
    tags: ["Research", "Edge Cases", "Systems"],
    image: madhuSketchSolver,
    alt: "Hand-drawn ink sketch of Madhu as a problem solver twisting and solving a Rubik's cube puzzle",
    lines: [
      [
        { char: "P", cls: "portfolio-outline-stroke -translate-y-1 -rotate-2" },
        { char: "R", cls: "text-espresso translate-y-1" },
        { char: "O", cls: "text-terracotta -translate-y-1 rotate-2" },
        { char: "B", cls: "text-espresso translate-y-1 -rotate-1" },
        { char: "L", cls: "portfolio-outline-terracotta -translate-y-1" },
        { char: "E", cls: "text-espresso translate-y-1 rotate-1" },
        { char: "M", cls: "text-espresso -translate-y-1 -rotate-2" },
      ],
      [
        { char: "S", cls: "text-terracotta translate-y-1 -rotate-2" },
        { char: "O", cls: "-translate-y-1", glyph: "puzzleO" },
        { char: "L", cls: "text-espresso translate-y-1" },
        { char: "V", cls: "text-terracotta -translate-y-1 rotate-2" },
        { char: "E", cls: "portfolio-outline-terracotta translate-y-1 -rotate-1" },
        { char: "R", cls: "text-espresso -translate-y-1 rotate-1" },
      ],
    ],
  },
  {
    id: "fitness",
    kicker: "Gym, Iron & Discipline",
    headlineTop: "Heavy Barbells After",
    headlineAccent: "Eight Hours In Figma",
    bio: "Showing up consistently under iron — the fastest mental cache reset and discipline builder I know.",
    tags: ["Gym & Iron", "Consistency", "Energy"],
    image: madhuSketchFitness,
    alt: "Hand-drawn ink sketch of Madhu in a sleeveless hoodie holding a heavy Olympic barbell with iron weight plates across his shoulders",
    lines: [
      [
        { char: "F", cls: "text-espresso -translate-y-2 sm:-translate-y-4 -rotate-2" },
        { char: "I", cls: "translate-y-1 sm:translate-y-2", glyph: "dumbbellI" },
        { char: "T", cls: "text-terracotta -translate-y-2 sm:-translate-y-3 rotate-1" },
        { char: "N", cls: "portfolio-outline-stroke translate-y-1 sm:translate-y-2 -rotate-1" },
        { char: "E", cls: "text-espresso -translate-y-2 sm:-translate-y-3 rotate-2" },
        { char: "S", cls: "portfolio-outline-terracotta translate-y-1 sm:translate-y-2 -rotate-2" },
        { char: "S", cls: "text-terracotta -translate-y-1 sm:-translate-y-3 rotate-1" },
      ],
    ],
  },
  {
    id: "cooking",
    kicker: "Midnight Cooking & Instinct",
    headlineTop: "Dialing Every Detail",
    headlineAccent: "By Honest Instinct",
    bio: "Zero recipe tabs open — hands-on iteration and late-night experimentation you can actually taste.",
    tags: ["Cooking", "Instinct", "Lemon Tea"],
    image: madhuSketchCook,
    alt: "Hand-drawn ink sketch of Madhu smiling in an apron holding a steaming frying pan and wooden tasting spoon",
    lines: [
      [
        { char: "C", cls: "text-espresso -translate-y-2 sm:-translate-y-4 -rotate-2" },
        { char: "O", cls: "portfolio-outline-stroke translate-y-1 sm:translate-y-2 rotate-1" },
        { char: "O", cls: "-translate-y-1 sm:-translate-y-2 rotate-2", glyph: "omelet" },
        { char: "K", cls: "text-espresso translate-y-2 sm:translate-y-3 -rotate-1" },
        { char: "I", cls: "text-terracotta -translate-y-2 sm:-translate-y-3 rotate-1" },
        { char: "N", cls: "portfolio-outline-terracotta translate-y-1 sm:translate-y-2 -rotate-2" },
        { char: "G", cls: "text-espresso -translate-y-2 sm:-translate-y-3 rotate-2" },
      ],
    ],
  },
];

const CORE_INDICES = [0, 1, 2]; // Designer, Artist, Problem Solver (2:1 emphasis)
const HOBBY_INDICES = [3, 4]; // Fitness, Cooking (randomized personal bursts)

/**
 * Timed 5-Sketch Layered Hero Section
 * - Purely timed automatic transitions (no pills, no click-to-switch, no location text)
 * - 2:1 craft-to-hobby rhythm: emphasizes Designer, Artist & Problem Solver twice as often,
 *   sprinkling in randomized Fitness or Cooking hobby slides between every pair of core craft slides
 * - Strictly 2 fonts: Cabin Sketch (special display) & Plus Jakarta Sans (normal)
 * - Every background title incorporates a hand-drawn representational ink element
 * - Tall foreground hand-drawn sketch overlaps the background title cleanly
 */
export default function GoldenHero() {
  const [stateIdx, setStateIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const rotationRef = useRef({ turn: 0, coreCursor: 1 });

  const current = HERO_STATES[stateIdx];

  // Preload secondary sketches lazily after initial paint so the primary Designer sketch loads first
  useEffect(() => {
    const preload = () => {
      HERO_STATES.slice(1).forEach((st) => {
        const img = new Image();
        img.decoding = "async";
        img.src = st.image;
      });
    };
    const timer = window.setTimeout(preload, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Automatic 2:1 weighted timed rotation:
  // Always opens on Designer, then shows 2 Core Craft roles (Designer / Artist / Problem Solver)
  // for every 1 randomly picked Hobby (Fitness / Cooking)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      const r = rotationRef.current;
      r.turn += 1;
      if (r.turn % 3 === 2) {
        const randomHobby =
          HOBBY_INDICES[Math.floor(Math.random() * HOBBY_INDICES.length)];
        setStateIdx(randomHobby);
      } else {
        const nextCore = CORE_INDICES[r.coreCursor % CORE_INDICES.length];
        r.coreCursor += 1;
        setStateIdx(nextCore);
      }
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 10;
      const ny = (e.clientY / window.innerHeight - 0.5) * 7;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const isMultiLine = current.lines.length > 1;
  const isShortWord = !isMultiLine && current.lines[0].length <= 6;

  return (
    <section
      aria-label="Introduction — Madhu Designer Portfolio"
      className="reel-cream-paper relative flex min-h-[calc(100dvh-5rem)] w-full flex-col justify-end overflow-hidden text-espresso"
    >
      {/* Semantic accessible heading */}
      <h1 className="sr-only">
        Madhu — Designer, Artist, Problem Solver, Fitness, and Cooking Portfolio
      </h1>

      {/* =====================================================================
          MAIN LAYERED HERO STAGE
         ===================================================================== */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-10 pt-2 sm:pt-3">
        {/* Clean Minimal Kicker + Subtle Passive Index */}
        <div className="relative z-30 flex items-center justify-between text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.2em] text-espresso-muted">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.25 }}
            >
              {current.kicker}
            </motion.span>
          </AnimatePresence>

          <span
            aria-hidden="true"
            className="font-sans text-[11px] font-bold tracking-[0.2em] text-espresso/45"
          >
            0{stateIdx + 1} / 0{HERO_STATES.length}
          </span>
        </div>

        {/* CENTER COMPOSITE STAGE: Giant Abstract Title + Taller Overlapping Sketch */}
        <div className="relative flex flex-1 flex-col items-center justify-end">
          {/* LAYER 1: Giant Abstract Background Title with Embedded Representational Elements */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 z-10 grid place-items-center select-none ${
              isMultiLine
                ? "top-[9%] sm:top-[11%] md:top-[12%]"
                : "top-[14%] sm:top-[17%] md:top-[18%]"
            }`}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="col-start-1 row-start-1 relative flex w-full flex-col items-center justify-center"
              >
                {current.lines.map((line, lineIdx) => (
                  <div
                    key={`${current.id}-line-${lineIdx}`}
                    className={`relative flex w-full items-center justify-center gap-[0.025em] font-sketch font-bold uppercase leading-[0.86] ${
                      isMultiLine
                        ? "text-[clamp(3.6rem,12.8vw,11.6rem)]"
                        : isShortWord
                          ? "text-[clamp(5.2rem,19.4vw,17.4rem)]"
                          : "text-[clamp(4.4rem,16.4vw,15rem)]"
                    }`}
                  >
                    {line.map((item, charIdx) => (
                      <motion.span
                        key={`${current.id}-${lineIdx}-${charIdx}`}
                        initial={{ opacity: 0, y: 16, rotate: -3 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: charIdx * 0.028,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`relative inline-flex items-center justify-center ${item.cls}`}
                      >
                        {item.glyph ? (
                          <CustomGlyph kind={item.glyph} />
                        ) : (
                          item.char
                        )}

                        {/* Designer Figma-style bounding box + 4 selection corner handles */}
                        {item.frameBox && (
                          <span className="pointer-events-none absolute -inset-x-[0.06em] inset-y-[0.05em] border-2 border-terracotta/85">
                            <span className="absolute -left-1.5 -top-1.5 size-3 border-2 border-terracotta bg-cream-card" />
                            <span className="absolute -right-1.5 -top-1.5 size-3 border-2 border-terracotta bg-cream-card" />
                            <span className="absolute -bottom-1.5 -left-1.5 size-3 border-2 border-terracotta bg-cream-card" />
                            <span className="absolute -bottom-1.5 -right-1.5 size-3 border-2 border-terracotta bg-cream-card" />
                          </span>
                        )}

                        {/* Designer hand-drawn vector pen nib above "I" */}
                        {item.penNib && (
                          <svg
                            viewBox="0 0 36 42"
                            className="pointer-events-none absolute -top-[0.26em] left-1/2 -translate-x-1/2 w-[0.24em] h-[0.28em]"
                            fill="none"
                          >
                            <path
                              d="M18 3 L30 24 L23 36 L13 36 L6 24 Z"
                              fill="#E65027"
                              stroke="#151311"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <line x1="18" y1="3" x2="18" y2="20" stroke="#151311" strokeWidth="2.5" />
                            <circle cx="18" cy="22" r="3.5" fill="#FAF7F0" stroke="#151311" strokeWidth="2.2" />
                          </svg>
                        )}
                      </motion.span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* LAYER 2: Taller Foreground Hand-Drawn Sketch Overlapping the Background Title */}
          <div className="pointer-events-none relative z-20 mt-4 sm:mt-6 flex justify-center -mb-4 sm:-mb-6">
            <motion.div
              animate={{ x: parallax.x, y: parallax.y }}
              transition={{ type: "spring", stiffness: 110, damping: 22 }}
              className="relative grid place-items-end justify-items-center"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  fetchPriority={stateIdx === 0 ? "high" : "auto"}
                  decoding="async"
                  draggable={false}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="col-start-1 row-start-1 h-[58dvh] sm:h-[68dvh] md:h-[75dvh] lg:h-[78dvh] max-h-[680px] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_20px_30px_rgba(21,19,17,0.16)] select-none"
                />
              </AnimatePresence>
            </motion.div>
          </div>

          {/* LAYER 3: Clean Flanking Copy (Bottom-Left & Bottom-Right) */}
          <div className="relative z-30 w-full pb-6 pt-4 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-7 md:py-0">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              {/* Bottom-Left: Dynamic Supporting Headline */}
              <div className="md:pointer-events-auto max-w-[270px] lg:max-w-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-sans text-xl sm:text-2xl lg:text-[1.6rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-espresso">
                      {current.headlineTop}
                      <span className="block text-terracotta">
                        {current.headlineAccent}
                      </span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-espresso-muted">
                      {current.tags.map((tag, i) => (
                        <React.Fragment key={tag}>
                          {i > 0 && <span className="text-terracotta">•</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom-Right: Circular Work Badge + Synced Bio */}
              <div className="md:pointer-events-auto flex items-end justify-between md:flex-col md:items-end gap-4">
                <a
                  href="#selected-work"
                  data-cursor="EXPLORE"
                  className="group inline-flex size-20 sm:size-24 flex-col items-center justify-center rounded-full border-2 border-espresso bg-cream-card text-espresso shadow-clipping transition-all hover:scale-105 hover:border-terracotta hover:bg-terracotta hover:text-white"
                >
                  <ArrowDownRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  <span className="mt-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wider">
                    Work
                  </span>
                </a>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-[240px] text-left md:text-right font-sans text-xs sm:text-[13px] font-medium leading-relaxed text-espresso-muted"
                  >
                    {current.bio}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TORN TERRACOTTA PAPER TRANSITION INTO "THE JOURNEY SO FAR"
         ===================================================================== */}
      <div className="relative z-30 w-full leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          className="block w-full h-7 sm:h-10"
          aria-hidden="true"
        >
          <path
            d="M0,26 L62,18 L128,30 L198,14 L272,24 L348,12 L426,28 L508,16 L592,26 L678,10 L762,24 L846,15 L932,29 L1018,14 L1106,25 L1194,13 L1282,27 L1366,17 L1440,24 L1440,52 L0,52 Z"
            fill="rgba(21,19,17,0.08)"
            transform="translate(0,-3)"
          />
          <path
            d="M0,28 L62,20 L128,32 L198,16 L272,26 L348,14 L426,30 L508,18 L592,28 L678,12 L762,26 L846,17 L932,31 L1018,16 L1106,27 L1194,15 L1282,29 L1366,19 L1440,26 L1440,52 L0,52 Z"
            fill="#FAF7F0"
            transform="translate(0,-1.5)"
          />
          <path
            d="M0,30 L62,22 L128,34 L198,18 L272,28 L348,16 L426,32 L508,20 L592,30 L678,14 L762,28 L846,19 L932,33 L1018,18 L1106,29 L1194,17 L1282,31 L1366,21 L1440,28 L1440,52 L0,52 Z"
            fill="#E65027"
          />
        </svg>
      </div>
    </section>
  );
}
