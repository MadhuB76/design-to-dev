import React, { useEffect, useRef, useState } from "react";
import researchSvg from "../../assets/Research.svg";
import uiDesignSvg from "../../assets/UI Design.svg";
import testingSvg from "../../assets/Testing.svg";
import experienceSvg from "../../assets/Experience.svg";
import projectsSvg from "../../assets/Projects!.svg";
import comingSoonSvg from "../../assets/Coming Soon.svg";

const MADHU_JOURNEY = [
  {
    id: "j-01",
    num: "01",
    year: "2002",
    badge: "ORIGIN · INDIA",
    title: "Margins Full of Doodles",
    body: "Born in 2002. Long before I knew what UI/UX was called, every notebook margin was packed with sketches, comic panels, and half-built ideas.",
    note: "curiosity dialed way too high",
    doodle: comingSoonSvg,
    x: 150,
    row: "bottom",
  },
  {
    id: "j-02",
    num: "02",
    year: "2020",
    badge: "B.TECH · COMPUTER SCIENCE",
    title: "Code Met Visual Craft",
    body: "Studied Computer Science at Parul University — learning how systems work under the hood while falling down the rabbit hole of interfaces and typography.",
    note: "where logic met sketchbooks",
    doodle: researchSvg,
    x: 710,
    row: "top",
  },
  {
    id: "j-03",
    num: "03",
    year: "2022",
    badge: "AGE 20 · FIRST CLIENT",
    title: "First Paid Gig Felt Unreal",
    body: "Landed my first freelance client project at twenty. Seeing a rough sketch turn into something a real business shipped and paid for changed everything.",
    note: "taking care of the people I love",
    doodle: uiDesignSvg,
    x: 1270,
    row: "bottom",
  },
  {
    id: "j-04",
    num: "04",
    year: "2023–24",
    badge: "CODETTA DIGITAL",
    title: "Brand Systems & Global Shopify",
    body: "Held a dual UX/UI & brand role at Codetta Digital — researching UK print manufacturing and shipping SuperTuff Menus for hospitality buyers worldwide.",
    note: "understand the business before pixels",
    doodle: projectsSvg,
    x: 1830,
    row: "top",
  },
  {
    id: "j-05",
    num: "05",
    year: "2025",
    badge: "SUGARINC · HYDERABAD",
    title: "Multi-Role Ecosystems & Real Lessons",
    body: "Joined Sugarinc Network Solutions. Designed multi-role service workflows (HELPI) and motorsport concepts (xlr8), learning how code constraints shape UX.",
    note: "prototypes must survive real code",
    doodle: testingSvg,
    x: 2390,
    row: "bottom",
  },
  {
    id: "j-06",
    num: "06",
    year: "2026 · NOW",
    badge: "DESIGN + FRONT-END",
    title: "Building Ledger & Figuring Things Out",
    body: "Designing and coding multi-entity financial workflows in Ledger — pairing systems architecture with React craft, gym iron, and late-night lemon tea.",
    note: "entering the work next ↓",
    doodle: experienceSvg,
    x: 2950,
    row: "top",
  },
];

/**
 * Horizontal Scroll Director-Line Timeline
 * - Sticky horizontal scroll canvas on the reel's rich terracotta (#E65027) paper
 * - The continuous cream-white Director Line enters vertically from the top (from GoldenHero),
 *   gradually draws itself across all 6 personalized Madhu cards with a live tracking ink-tip dot,
 *   and curves downward off the bottom edge at the end to enter the Products section below!
 */
export default function DirectorTimeline() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [pathLen, setPathLen] = useState(4600);
  const [tipPoint, setTipPoint] = useState({ x: 110, y: 120 });
  const [viewportW, setViewportW] = useState(1280);

  const TRACK_WIDTH = 3480;

  useEffect(() => {
    const updateMetrics = () => {
      setViewportW(window.innerWidth);
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        setPathLen(len);
      }
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      setProgress(p);

      if (pathRef.current) {
        const total = pathRef.current.getTotalLength();
        // Start slightly drawn on entry (6%) and complete 100% into the bottom exit at p=1
        const drawn = total * Math.min(1, 0.06 + p * 0.94);
        const pt = pathRef.current.getPointAtLength(drawn);
        setTipPoint({ x: pt.x, y: pt.y });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const maxShift = Math.max(0, TRACK_WIDTH - viewportW + 80);
  const translateX = -progress * maxShift;

  const drawRatio = Math.min(1, 0.06 + progress * 0.94);
  const dashOffset = pathLen * (1 - drawRatio);

  const activeIdx = Math.min(
    MADHU_JOURNEY.length - 1,
    Math.round(progress * (MADHU_JOURNEY.length - 1)),
  );

  const jumpTo = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target = top + (idx / (MADHU_JOURNEY.length - 1)) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  // Continuous Director Path:
  // Enters vertically at top-left (M 95 0 -> L 95 155), weaves through all 6 stages with expressive loops,
  // and exits vertically downward off the floor at the far right (L 3375 560) into Selected Work!
  const DIRECTOR_PATH =
    "M 95 0 L 95 160 C 95 255, 190 275, 310 265 C 470 250, 560 405, 510 435 C 460 462, 445 335, 590 240 C 715 160, 815 150, 930 185 C 1090 230, 1210 320, 1410 295 C 1575 275, 1680 405, 1630 438 C 1580 468, 1555 340, 1715 245 C 1855 165, 1965 155, 2095 190 C 2265 235, 2385 325, 2565 295 C 2745 265, 2885 165, 3095 190 C 3275 212, 3375 315, 3375 435 L 3375 560";

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-label="The journey so far"
      className="relative h-[360vh] w-full"
    >
      <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden reel-terracotta-paper text-cream">
        {/* Top Minimal Timeline Header */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-10 pt-6 pb-3 border-b border-cream/20">
          <span className="font-hand text-xl sm:text-2xl text-cream/90">
            Madhu Bavireddy
          </span>
          <h2 className="font-sketch text-2xl sm:text-4xl font-bold uppercase tracking-widest text-cream">
            The Journey So Far
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-widest text-cream/85">
            2002 — Present
          </span>
        </div>

        {/* =================================================================
            HORIZONTAL STAGE DIRECTED BY THE SELF-DRAWING INK LINE
           ================================================================= */}
        <div className="relative flex-1 flex items-center overflow-hidden">
          <div
            className="relative h-[530px] shrink-0 will-change-transform"
            style={{
              width: `${TRACK_WIDTH}px`,
              transform: `translate3d(${translateX}px, 0, 0)`,
            }}
          >
            {/* Continuous Director SVG Line */}
            <svg
              viewBox="0 0 3480 530"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Subtle preview dotted path ahead */}
              <path
                d={DIRECTOR_PATH}
                stroke="rgba(250, 247, 240, 0.22)"
                strokeWidth="2"
                strokeDasharray="5 8"
              />

              {/* Active Self-Drawing Solid Director Line (normalized via pathLength="1") */}
              <path
                ref={pathRef}
                d={DIRECTOR_PATH}
                pathLength="1"
                stroke="#FAF7F0"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="1"
                strokeDashoffset={Math.max(0, 1 - drawRatio)}
                style={{
                  transition: "stroke-dashoffset 75ms linear",
                }}
              />

              {/* Cursive Handwritten Whispers Along the Open Loops Between Cards */}
              {MADHU_JOURNEY.slice(0, -1).map((item, idx) => (
                <text
                  key={`whisper-${item.id}`}
                  x={item.x + 365}
                  y={idx % 2 === 0 ? 462 : 98}
                  fill="rgba(250, 247, 240, 0.9)"
                  style={{ fontFamily: '"Caveat", cursive', fontSize: "23px" }}
                >
                  {item.note}
                </text>
              ))}

              {/* Exit Cue at the End of the Line Directing Into Selected Work! */}
              <text
                x="3240"
                y="495"
                fill="#FAF7F0"
                style={{ fontFamily: '"Caveat", cursive', fontSize: "24px" }}
              >
                into selected work ↓
              </text>

              {/* Glowing Live Ink-Tip Director Dot Riding the Leading Edge! */}
              <circle
                cx={tipPoint.x}
                cy={tipPoint.y}
                r="11"
                fill="rgba(250, 247, 240, 0.28)"
              />
              <circle
                cx={tipPoint.x}
                cy={tipPoint.y}
                r="5.5"
                fill="#FAF7F0"
                stroke="#151311"
                strokeWidth="2"
              />
            </svg>

            {/* Personalized Madhu Milestone Cards (UX Selection Handles + Sketch Vignette) */}
            {MADHU_JOURNEY.map((stage, idx) => {
              const isCurrent = idx === activeIdx;
              const isTop = stage.row === "top";

              return (
                <article
                  key={stage.id}
                  onClick={() => jumpTo(idx)}
                  data-cursor="CHAPTER"
                  className="group absolute w-[320px] sm:w-[350px] cursor-pointer"
                  style={{
                    left: `${stage.x}px`,
                    top: isTop ? "62px" : "195px",
                  }}
                >
                  <div
                    className={`relative rounded-xl border bg-cream-card p-5 text-espresso transition-all duration-300 ${
                      isCurrent
                        ? "border-espresso shadow-[0_18px_40px_rgba(21,19,17,0.28)] -translate-y-1"
                        : "border-espresso/20 shadow-md opacity-92 hover:opacity-100 hover:-translate-y-0.5"
                    }`}
                  >
                    {/* Personalized Designer Touch: Figma-style 6px selection corner nodes on active card! */}
                    {isCurrent && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -left-1 -top-1 size-2 border border-terracotta bg-cream-card"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -right-1 -top-1 size-2 border border-terracotta bg-cream-card"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 -left-1 size-2 border border-terracotta bg-cream-card"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 -right-1 size-2 border border-terracotta bg-cream-card"
                        />
                      </>
                    )}

                    {/* Top Meta Bar */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-2.5 py-0.5 font-mono text-[10px] font-bold text-cream">
                        <span>{stage.num}</span>
                        <span className="text-terracotta">·</span>
                        <span>{stage.year}</span>
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-terracotta font-semibold">
                        {stage.badge}
                      </span>
                    </div>

                    {/* Title & Story */}
                    <h3 className="mt-3 text-lg sm:text-xl font-extrabold tracking-tight text-espresso leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-espresso-muted">
                      {stage.body}
                    </p>

                    {/* Personal Sketch + Margin Note Footer */}
                    <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-espresso/10 pt-2.5">
                      <img
                        src={stage.doodle}
                        alt=""
                        loading="lazy"
                        className="h-9 w-16 object-contain opacity-90"
                      />
                      <span className="font-hand text-lg text-terracotta leading-none">
                        “{stage.note}”
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Chapter Pill Scrubber */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-start gap-2 px-6 sm:px-10 pb-14 sm:pb-5 pt-2.5 border-t border-cream/20">
          <span className="hidden lg:inline font-hand text-xl text-cream/90 mr-3">
            follow the line →
          </span>
          {MADHU_JOURNEY.map((st, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpTo(idx)}
                className={`rounded-full px-3 py-1 font-mono text-[10px] sm:text-[11px] transition-all ${
                  active
                    ? "bg-espresso text-cream font-bold scale-105 shadow"
                    : "bg-cream/15 text-cream/90 hover:bg-cream/25"
                }`}
              >
                {st.num} · {st.year}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
