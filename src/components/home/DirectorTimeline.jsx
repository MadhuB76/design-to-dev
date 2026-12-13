import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import sparkDoodle from "../../assets/timeline/journey-01-spark.png";
import shiftDoodle from "../../assets/timeline/journey-02-shift.png";
import leapDoodle from "../../assets/timeline/journey-03-leap.png";
import projectsSvg from "../../assets/Projects!.svg";
import balanceDoodle from "../../assets/timeline/journey-05-balance.png";
import experienceSvg from "../../assets/Experience.svg";

const MADHU_JOURNEY = [
  {
    id: "j-01",
    num: "01",
    label: "Spark",
    badge: "THE SPARK",
    title: "Margins Full of Chaos",
    body: "Before ever knowing what design meant, every blank page was full of restless sketches, wild scribbles, and curiosity about how things work.",
    note: "curiosity dialed way too high",
    doodle: sparkDoodle,
    invertSvg: false,
    x: 115,
    row: "bottom",
  },
  {
    id: "j-02",
    num: "02",
    label: "Shift",
    badge: "THE SHIFT",
    title: "Seeing Beyond the Surface",
    body: "Drawing slowly turned into noticing — asking why one experience feels effortless while another makes people pause, squint, and give up.",
    note: "every friction hides a clue",
    doodle: shiftDoodle,
    invertSvg: false,
    x: 590,
    row: "top",
  },
  {
    id: "j-03",
    num: "03",
    label: "Leap",
    badge: "THE LEAP",
    title: "When a Sketch Landed",
    body: "Putting a rough idea into someone's hands for the first time changed everything — watching a quiet doodle actually solve something real.",
    note: "ideas matter when they land",
    doodle: leapDoodle,
    invertSvg: false,
    x: 1065,
    row: "bottom",
  },
  {
    id: "j-04",
    num: "04",
    label: "Room",
    badge: "THE ROOM",
    title: "Speaking for the Craft",
    body: "Design stops being a solo sketchbook pretty quickly. The real growth happened in rooms full of people — listening hard, pitching, and finding clarity together.",
    note: "listen twice, then draw",
    doodle: projectsSvg,
    invertSvg: true,
    x: 1540,
    row: "top",
  },
  {
    id: "j-05",
    num: "05",
    label: "Balance",
    badge: "THE BALANCE",
    title: "Where Chaos Meets Structure",
    body: "Wild ideas need rails, and rigid systems need soul. Letting messy instinct collide with calm structure is where the best craft begins.",
    note: "wild ideas, calm bones",
    doodle: balanceDoodle,
    invertSvg: false,
    x: 2015,
    row: "bottom",
  },
  {
    id: "j-06",
    num: "06",
    label: "Now",
    badge: "RIGHT NOW",
    title: "Good? Yes. Better? Always.",
    body: "How is it going? Honestly, it's good — and it can always be better. Still questioning, still untangling messy problems, still chasing the sharper version.",
    note: "entering the work next ↓",
    doodle: experienceSvg,
    invertSvg: true,
    x: 2490,
    row: "top",
  },
];

// Tangled-to-structured freehand Director Line weaving through the center corridor (y ≈ 225..304):
// Extra loose & tangled through early chaos (01–03), finding confident rhythmic loops as chaos meets structure (04–06)
const DIRECTOR_PATH =
  "M 78 0 L 78 188 C 78 264, 136 288, 198 262 C 248 240, 260 292, 224 300 C 190 308, 194 246, 258 248 C 304 250, 326 286, 298 294 C 272 302, 276 244, 344 250 C 402 256, 444 282, 488 266 C 534 250, 546 296, 512 302 C 478 308, 478 246, 558 244 C 626 242, 672 282, 738 258 C 792 238, 820 284, 788 294 C 758 304, 756 244, 836 248 C 912 252, 958 286, 1020 266 C 1070 250, 1082 294, 1046 302 C 1014 308, 1016 248, 1102 250 C 1180 252, 1240 284, 1312 262 C 1368 244, 1402 290, 1368 302 C 1334 312, 1334 248, 1422 244 C 1502 240, 1568 272, 1644 254 C 1696 242, 1720 282, 1688 292 C 1658 302, 1658 246, 1742 250 C 1836 254, 1902 278, 1986 258 C 2040 246, 2060 286, 2028 296 C 1998 304, 1998 248, 2088 252 C 2188 256, 2268 276, 2364 254 C 2422 240, 2450 280, 2418 290 C 2388 300, 2388 246, 2482 248 C 2582 250, 2666 268, 2746 252 C 2834 236, 2890 278, 2890 368 L 2890 560";

const TRACK_WIDTH = 3020;

/**
 * Seamless Open-Canvas Designer Journey Timeline
 * - Pure white brush-ink illustrations directly on terracotta (zero boxes, zero medallions)
 * - Consistent hand-drawn style matching Madhu's original `Experience.svg` & `Projects!.svg`
 * - Pure designer journey narrative (no apps, companies, tools, or years) — chaos meeting structure
 * - Tangled-to-structured white Director Line drawn smoothly on the GPU in lockstep with scroll
 */
export default function DirectorTimeline() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const tipGlowRef = useRef(null);
  const tipDotRef = useRef(null);
  const pathLenRef = useRef(5600);
  const [viewportW, setViewportW] = useState(1280);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const updateMetrics = () => {
      setViewportW(window.innerWidth);
      if (pathRef.current) {
        pathLenRef.current = pathRef.current.getTotalLength();
      }
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const isMobile = viewportW < 640;
  const startShift = isMobile ? -78 : 0;
  const maxShift = Math.max(0, TRACK_WIDTH - viewportW + 100);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.28,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [startShift, -maxShift]);
  const lineProgress = useTransform(smoothProgress, [0, 1], [0.045, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const p = Math.max(0, Math.min(1, latest));
    const nextIdx = Math.min(
      MADHU_JOURNEY.length - 1,
      Math.round(p * (MADHU_JOURNEY.length - 1)),
    );
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));

    if (pathRef.current && tipGlowRef.current && tipDotRef.current) {
      const total = pathLenRef.current || pathRef.current.getTotalLength();
      const drawn = total * Math.min(1, 0.045 + p * 0.955);
      const pt = pathRef.current.getPointAtLength(drawn);
      const cx = String(pt.x);
      const cy = String(pt.y);
      tipGlowRef.current.setAttribute("cx", cx);
      tipGlowRef.current.setAttribute("cy", cy);
      tipDotRef.current.setAttribute("cx", cx);
      tipDotRef.current.setAttribute("cy", cy);
    }
  });

  const jumpTo = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target = top + (idx / (MADHU_JOURNEY.length - 1)) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-label="The journey so far"
      className="relative h-[380vh] w-full"
    >
      <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden reel-terracotta-paper text-cream">
        {/* Top Minimal Timeline Header */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-10 pt-6 pb-3 border-b border-cream/20">
          <span className="hidden sm:inline font-sketch text-xl sm:text-2xl font-bold text-cream/90">
            Madhu
          </span>
          <h2 className="pr-44 sm:pr-0 font-sketch text-xl sm:text-4xl font-bold uppercase tracking-wider sm:tracking-widest text-cream leading-tight">
            The Journey So Far
          </h2>
          <span className="hidden md:inline pr-36 sm:pr-44 font-sans text-[11px] font-bold uppercase tracking-widest text-cream/85">
            Scroll to Follow
          </span>
        </div>

        {/* =================================================================
            OPEN TERRACOTTA CANVAS WITH CHAOS-TO-STRUCTURE WHITE LINE & ART
           ================================================================= */}
        <div className="relative flex-1 flex items-center overflow-hidden">
          <motion.div
            className="relative h-[550px] shrink-0 will-change-transform"
            style={{
              width: `${TRACK_WIDTH}px`,
              x: trackX,
            }}
          >
            {/* Tangled-to-Structured Continuous Director SVG Line */}
            <svg
              viewBox="0 0 3020 550"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Subtle dashed preview of the tangled path ahead */}
              <path
                d={DIRECTOR_PATH}
                stroke="rgba(250, 247, 240, 0.22)"
                strokeWidth="2.2"
                strokeDasharray="6 8"
              />

              {/* Seamless Self-Drawing Solid White Tangled Director Line */}
              <motion.path
                ref={pathRef}
                d={DIRECTOR_PATH}
                stroke="#FAF7F0"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: lineProgress }}
              />

              {/* Sketch Whispers in Open Opposite Halves */}
              {MADHU_JOURNEY.slice(0, -1).map((item, idx) => (
                <text
                  key={`whisper-${item.id}`}
                  x={item.x + 85}
                  y={idx % 2 === 0 ? 112 : 448}
                  fill="rgba(250, 247, 240, 0.72)"
                  style={{
                    fontFamily: '"Cabin Sketch", sans-serif',
                    fontSize: "20px",
                    fontWeight: 700,
                  }}
                >
                  {item.note}
                </text>
              ))}

              {/* Exit Cue Directing Into Selected Work */}
              <text
                x="2690"
                y="458"
                fill="#FAF7F0"
                style={{
                  fontFamily: '"Cabin Sketch", sans-serif',
                  fontSize: "22px",
                  fontWeight: 700,
                }}
              >
                into selected work ↓
              </text>

              {/* Glowing Live Ink-Tip Director Dot Riding Every Loop at 120fps */}
              <circle
                ref={tipGlowRef}
                cx="78"
                cy="188"
                r="12"
                fill="rgba(250, 247, 240, 0.28)"
              />
              <circle
                ref={tipDotRef}
                cx="78"
                cy="188"
                r="5.5"
                fill="#FAF7F0"
                stroke="#151311"
                strokeWidth="2.2"
              />
            </svg>

            {/* Closer Designer Journey Milestones (Consistent Hand-Drawn White Ink Directly on Terracotta) */}
            {MADHU_JOURNEY.map((stage, idx) => {
              const isCurrent = idx === activeIdx;
              const isTop = stage.row === "top";

              return (
                <article
                  key={stage.id}
                  onClick={() => jumpTo(idx)}
                  data-cursor="CHAPTER"
                  className={`group absolute w-[320px] sm:w-[445px] cursor-pointer transition-opacity duration-500 ${
                    isCurrent ? "opacity-100" : "opacity-82 hover:opacity-100"
                  }`}
                  style={{
                    left: `${stage.x}px`,
                    top: isTop ? "6px" : "342px",
                  }}
                >
                  <div
                    className={`flex items-center gap-3.5 sm:gap-5 transition-transform duration-500 ${
                      isCurrent ? "translate-y-0 scale-[1.02]" : "translate-y-1 scale-100"
                    }`}
                  >
                    {/* Large Hand-Drawn Pure White-Ink Illustration Directly on Terracotta */}
                    <div className="relative shrink-0 flex h-28 w-32 sm:h-44 sm:w-48 items-center justify-center">
                      <img
                        src={stage.doodle}
                        alt={stage.title}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className={`h-full w-full object-contain select-none drop-shadow-[0_4px_12px_rgba(21,19,17,0.12)] ${
                          stage.invertSvg
                            ? "brightness-0 invert opacity-95"
                            : "opacity-95"
                        }`}
                      />
                    </div>

                    {/* Pure Designer Journey Copy Directly on Terracotta (Zero Apps, Companies, or Years) */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
                          <span>{stage.num}</span>
                          <span className="text-terracotta">•</span>
                          <span>{stage.badge}</span>
                        </span>
                      </div>

                      <h3 className="mt-2 font-sketch text-2xl sm:text-[1.75rem] font-bold tracking-wide text-cream leading-[1.06]">
                        {stage.title}
                      </h3>

                      <p className="mt-1.5 font-sans text-xs sm:text-[13px] font-medium leading-relaxed text-cream/92">
                        {stage.body}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Year-Free Chapter Pill Scrubber */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-5 sm:px-10 pb-5 sm:pb-6 pt-3 border-t border-cream/20">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="hidden lg:inline font-sketch text-xl font-bold text-cream/90 mr-2 shrink-0">
              follow the line →
            </span>
            {MADHU_JOURNEY.map((st, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${
                    active
                      ? "bg-espresso text-cream scale-105 shadow"
                      : "bg-cream/15 text-cream/90 hover:bg-cream/25"
                  }`}
                >
                  {st.num} · {st.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
