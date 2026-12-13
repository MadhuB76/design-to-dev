import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WAYPOINTS = [
  { x: 91, y: 84, angle: -30 },
  { x: 85, y: 76, angle: -55 },
  { x: 92, y: 68, angle: 25 },
  { x: 90, y: 88, angle: 165 },
  { x: 81, y: 86, angle: -95 },
];

/**
 * Interactive Wandering Ladybug Mascot
 * - Gently wanders around the viewport margin with zero hover text
 * - When clicked: squishes right in place with a terracotta splash stain
 *   and displays "Bug fixed!!!!" for 5 seconds, then clears the stain cleanly
 *   and waits 10 seconds before respawning at a fresh waypoint!
 */
export default function WanderingLadybug() {
  const [pos, setPos] = useState(WAYPOINTS[0]);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState("alive"); // "alive" | "squished" | "hidden"
  const [respawning, setRespawning] = useState(false);
  const stepRef = useRef(0);
  const clearTimerRef = useRef(null);
  const respawnTimerRef = useRef(null);

  const squished = phase === "squished";
  const hidden = phase === "hidden";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused || phase !== "alive") return;

    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % WAYPOINTS.length;
      setPos(WAYPOINTS[stepRef.current]);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused, phase]);

  useEffect(() => {
    return () => {
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
      if (respawnTimerRef.current) window.clearTimeout(respawnTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (phase !== "alive") return;
    setPhase("squished");
    setPaused(true);

    if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
    if (respawnTimerRef.current) window.clearTimeout(respawnTimerRef.current);

    // 1. After 5 seconds, clear the stain, squished bug & "Bug fixed!!!!" message
    clearTimerRef.current = window.setTimeout(() => {
      setPhase("hidden");

      // 2. Wait 10 seconds after the marks are gone, then respawn at a fresh waypoint
      respawnTimerRef.current = window.setTimeout(() => {
        setRespawning(true);
        stepRef.current = (stepRef.current + 2) % WAYPOINTS.length;
        setPos(WAYPOINTS[stepRef.current]);
        setPhase("alive");
        setPaused(false);
        window.setTimeout(() => setRespawning(false), 120);
      }, 10000);
    }, 5000);
  };

  return (
    <div
      className={`fixed z-30 hidden sm:block pointer-events-none ${
        squished || respawning
          ? "transition-none"
          : "transition-all duration-[4200ms] ease-in-out"
      }`}
      style={{
        left: `${pos.x}vw`,
        top: `${pos.y}vh`,
      }}
    >
      <div className="relative pointer-events-auto flex items-center justify-center">
        {/* "Bug fixed!!!!" message right where it got squished (auto-clears after 5s) */}
        <AnimatePresence>
          {squished && (
            <motion.div
              role="status"
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
              className="absolute bottom-11 right-0 whitespace-nowrap rounded-xl border-2 border-espresso bg-cream-card px-3.5 py-2 shadow-clipping"
            >
              <p className="font-sketch text-lg font-bold tracking-wide text-terracotta leading-none">
                Bug fixed!!!!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Splash stain right underneath where the bug got squished (auto-clears after 5s) */}
        <AnimatePresence>
          {squished && (
            <motion.svg
              viewBox="0 0 100 100"
              initial={{ scale: 0.2, opacity: 0, rotate: -15 }}
              animate={{ scale: 1.15, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              className="pointer-events-none absolute -inset-5 size-20"
              aria-hidden="true"
            >
              <path
                d="M50 22 C56 20, 60 32, 68 28 C76 24, 72 39, 82 44 C90 48, 78 57, 79 65 C80 73, 66 71, 61 78 C55 86, 47 75, 39 79 C30 82, 31 69, 22 66 C14 63, 24 53, 21 44 C18 35, 32 37, 37 29 C41 22, 45 24, 50 22 Z"
                fill="#E65027"
                fillOpacity="0.88"
              />
              <circle cx="15" cy="30" r="3.2" fill="#E65027" />
              <circle cx="86" cy="28" r="2.8" fill="#E65027" />
              <circle cx="88" cy="74" r="3.5" fill="#E65027" />
              <circle cx="16" cy="78" r="2.6" fill="#E65027" />
              <circle cx="52" cy="11" r="2.4" fill="#E65027" />
              <circle cx="48" cy="89" r="2.6" fill="#E65027" />
              <ellipse cx="78" cy="18" rx="2" ry="3.5" fill="#151311" fillOpacity="0.3" transform="rotate(28 78 18)" />
              <ellipse cx="22" cy="19" rx="1.8" ry="3" fill="#151311" fillOpacity="0.3" transform="rotate(-35 22 19)" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Ladybug Button (zero hover text; squishes cleanly on click, hides cleanly during 10s respawn cooldown) */}
        <AnimatePresence>
          {!hidden && (
            <motion.button
              key="wandering-ladybug-btn"
              type="button"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleClick}
              onMouseEnter={() => {
                if (phase === "alive") setPaused(true);
              }}
              onMouseLeave={() => {
                if (phase === "alive") setPaused(false);
              }}
              aria-label={
                squished
                  ? "Bug fixed"
                  : "Wandering ladybug — click to squish"
              }
              className="relative z-10 group flex size-10 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              style={{
                transform: squished
                  ? "rotate(12deg) scaleX(1.38) scaleY(0.46)"
                  : `rotate(${pos.angle}deg)`,
                transition: squished
                  ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "transform 900ms ease",
              }}
            >
          <svg
            viewBox="0 0 36 36"
            className={`size-7 drop-shadow-sm transition-transform ${
              squished ? "opacity-95" : "group-hover:scale-125"
            }`}
            aria-hidden="true"
          >
            {/* Antennae */}
            <path
              d="M15 8 C13 4, 10 4, 9 6 M21 8 C23 4, 26 4, 27 6"
              stroke="#151311"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />
            {/* Tiny legs */}
            <path
              d={
                squished
                  ? "M10 15 L3 10 M9 20 L2 21 M11 25 L4 31 M26 15 L33 10 M27 20 L34 21 M25 25 L32 31"
                  : "M10 15 L6 13 M9 20 L5 21 M11 25 L7 28 M26 15 L30 13 M27 20 L31 21 M25 25 L29 28"
              }
              stroke="#151311"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Head */}
            <circle cx="18" cy="11" r="4.5" fill="#151311" />
            {/* Tiny X eyes when squished */}
            {squished && (
              <g stroke="#FAF7F0" strokeWidth="1.1" strokeLinecap="round">
                <path d="M15.4 9.6 L17.2 11.4 M17.2 9.6 L15.4 11.4" />
                <path d="M18.8 9.6 L20.6 11.4 M20.6 9.6 L18.8 11.4" />
              </g>
            )}
            {/* Shell */}
            <ellipse
              cx="18"
              cy="21"
              rx="9"
              ry="10.5"
              fill="#E65027"
              stroke="#151311"
              strokeWidth="1.5"
            />
            {/* Center wing split */}
            <line
              x1="18"
              y1="11.5"
              x2="18"
              y2="31.5"
              stroke="#151311"
              strokeWidth="1.4"
            />
            {/* Spots */}
            <circle cx="13.5" cy="17.5" r="1.7" fill="#151311" />
            <circle cx="22.5" cy="17.5" r="1.7" fill="#151311" />
            <circle cx="13" cy="24" r="1.5" fill="#151311" />
            <circle cx="23" cy="24" r="1.5" fill="#151311" />
            <circle cx="15" cy="28" r="1.1" fill="#151311" />
            <circle cx="21" cy="28" r="1.1" fill="#151311" />
            {/* Subtle highlight */}
            {!squished && (
              <ellipse
                cx="14.5"
                cy="15"
                rx="1.6"
                ry="0.9"
                fill="rgba(255,255,255,0.45)"
                transform="rotate(-25 14.5 15)"
              />
            )}
          </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
