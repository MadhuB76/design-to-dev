import React, { useEffect, useState } from "react";

const LADYBUG_QUIPS = [
  "just inspecting the 2px corner radius...",
  "found a bug! jk, it's a feature.",
  "try clicking the vinyl record!",
  "psst — hit Shuffle in the top bar.",
  "lemon tea break in 5 mins.",
  "curiosity > perfection.",
];

/**
 * A small recurring ladybug character that gently wanders near the bottom-right margin.
 * Purely playful, non-intrusive, pauses on hover/tap with a handwritten quip,
 * and respects prefers-reduced-motion.
 */
export default function WanderingLadybug() {
  const [pos, setPos] = useState({ x: 88, y: 84, angle: -25 });
  const [paused, setPaused] = useState(false);
  const [quipIndex, setQuipIndex] = useState(0);
  const [showQuip, setShowQuip] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const waypoints = [
      { x: 92, y: 84, angle: -30 },
      { x: 86, y: 78, angle: -55 },
      { x: 93, y: 70, angle: 25 },
      { x: 91, y: 89, angle: 165 },
      { x: 82, y: 88, angle: -95 },
    ];
    let step = 0;

    const timer = window.setInterval(() => {
      step = (step + 1) % waypoints.length;
      setPos(waypoints[step]);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTap = () => {
    setPaused((prev) => !prev);
    setQuipIndex((prev) => (prev + 1) % LADYBUG_QUIPS.length);
    setShowQuip(true);
    window.setTimeout(() => setShowQuip(false), 3800);
  };

  return (
    <div
      className="fixed z-30 hidden sm:block pointer-events-none transition-all duration-[4200ms] ease-in-out"
      style={{
        left: `${pos.x}vw`,
        top: `${pos.y}vh`,
      }}
    >
      <div className="relative pointer-events-auto">
        {showQuip && (
          <div
            role="status"
            className="absolute bottom-9 right-0 w-48 rounded-xl border border-ink/15 bg-[#FBF8F3] px-3 py-2 text-right shadow-clipping"
          >
            <p className="font-hand text-base leading-snug text-ink">
              {LADYBUG_QUIPS[quipIndex]}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={handleTap}
          onMouseEnter={() => {
            setPaused(true);
            setShowQuip(true);
          }}
          onMouseLeave={() => {
            setPaused(false);
            setShowQuip(false);
          }}
          aria-label="Curious ladybug mascot — click for a note"
          className="group flex size-9 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
          style={{
            transform: `rotate(${pos.angle}deg)`,
            transition: "transform 900ms ease",
          }}
        >
          <svg
            viewBox="0 0 36 36"
            className="size-7 drop-shadow-sm transition-transform group-hover:scale-125"
            aria-hidden="true"
          >
            {/* Antennae */}
            <path
              d="M15 8 C13 4, 10 4, 9 6 M21 8 C23 4, 26 4, 27 6"
              stroke="#171513"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />
            {/* Tiny legs */}
            <path
              d="M10 15 L6 13 M9 20 L5 21 M11 25 L7 28 M26 15 L30 13 M27 20 L31 21 M25 25 L29 28"
              stroke="#171513"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Head */}
            <circle cx="18" cy="11" r="4.5" fill="#171513" />
            {/* Shell */}
            <ellipse cx="18" cy="21" rx="9" ry="10.5" fill="#E2462A" stroke="#171513" strokeWidth="1.5" />
            {/* Center wing split */}
            <line x1="18" y1="11.5" x2="18" y2="31.5" stroke="#171513" strokeWidth="1.4" />
            {/* Spots */}
            <circle cx="13.5" cy="17.5" r="1.7" fill="#171513" />
            <circle cx="22.5" cy="17.5" r="1.7" fill="#171513" />
            <circle cx="13" cy="24" r="1.5" fill="#171513" />
            <circle cx="23" cy="24" r="1.5" fill="#171513" />
            <circle cx="15" cy="28" r="1.1" fill="#171513" />
            <circle cx="21" cy="28" r="1.1" fill="#171513" />
            {/* Subtle highlight */}
            <ellipse cx="14.5" cy="15" rx="1.6" ry="0.9" fill="rgba(255,255,255,0.45)" transform="rotate(-25 14.5 15)" />
          </svg>
        </button>
      </div>
    </div>
  );
}
