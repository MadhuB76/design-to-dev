import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import madhuDoodleChar from "../../assets/stickers/madhu-doodle-char.png";
import { profile } from "../../data/archiveData";

/**
 * Golden Ratio (1.618 : 1) Minimal Doodle Hero
 * - Exact warm cream (#F3EFE6) & terracotta (#E65027) palette from the reference reel
 * - Calm, uncluttered breathing room: ONLY the singular Golden-Ratio display text,
 *   Madhu's stylized 2D doodle character, whisper-quiet signature & subtle bottom strip
 * - Initiates the continuous Director Ink Line dropping down into the Timeline
 */
export default function GoldenHero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      aria-label="Introduction"
      className="reel-cream-paper relative flex min-h-dvh w-full flex-col justify-between overflow-hidden text-espresso"
    >
      {/* Ultra-subtle Golden Ratio (1 : 1.618) Architectural Proportion Guide in Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1618 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
      >
        {/* Golden vertical split at x = 1000 (61.8%) and golden horizontal at y = 618 */}
        <line x1="1000" y1="0" x2="1000" y2="1000" stroke="#151311" strokeWidth="1.5" />
        <line x1="1000" y1="618" x2="1618" y2="618" stroke="#151311" strokeWidth="1.5" />
        <line x1="1236" y1="618" x2="1236" y2="1000" stroke="#151311" strokeWidth="1.2" />
        {/* Golden arc */}
        <path
          d="M 0 1000 A 1000 1000 0 0 1 1000 0 A 618 618 0 0 1 1618 618 A 382 382 0 0 1 1236 1000"
          fill="none"
          stroke="#E65027"
          strokeWidth="2"
        />
      </svg>

      {/* =====================================================================
          SUBTLE TOP BAR (Just like the reel: signature + tiny year pill)
         ===================================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-espresso-muted/75">
          φ · 1 : 1.618
        </span>

        <div className="mx-auto sm:mx-0 flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 sm:w-12 bg-espresso/25" />
          <span className="font-hand text-2xl sm:text-[1.75rem] text-espresso tracking-wide">
            {profile.name}
          </span>
          <span aria-hidden="true" className="h-px w-8 sm:w-12 bg-espresso/25" />
        </div>

        <span className="doodle-pill px-3 py-0.5 font-mono text-[10px] text-espresso-muted">
          • 2026
        </span>
      </div>

      {/* =====================================================================
          GOLDEN RATIO CENTERPIECE (1.618fr : 1fr)
          Singular Display Text + Stylized Doodle Character of Madhu — Zero Clutter
         ===================================================================== */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-6 sm:px-10 py-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.618fr_1fr] lg:gap-6">
          {/* 61.8% Primary Golden Mass: Singular Monumental Text Scaled by φ = 1.618 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left select-none"
          >
            {/* φ^-2 subtle pencil whisper */}
            <p className="font-hand text-2xl sm:text-[1.75rem] text-terracotta mb-2 -rotate-1 inline-block">
              designing sense from curious chaos
            </p>

            {/* φ^0 Singular Monumental Title */}
            <h1 className="font-sans font-extrabold tracking-[-0.04em] text-espresso leading-[0.9] text-[clamp(3.6rem,8.4vw,7.4rem)]">
              CURIOUS
              <span className="block font-serif italic font-normal tracking-[-0.01em] text-terracotta text-[clamp(3.4rem,7.8vw,6.8rem)]">
                Designer.
              </span>
            </h1>
          </motion.div>

          {/* 38.2% Secondary Golden Focal Point: Stylized 2D Doodle Character of Madhu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{
                x: parallax.x,
                y: parallax.y,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              whileHover={{ scale: 1.03, rotate: -1.5 }}
              data-cursor="HEY!"
              className="relative"
            >
              <img
                src={madhuDoodleChar}
                alt="Stylized doodle character of Madhu sitting cross-legged with a stylus, sketchbook, and mug"
                fetchPriority="high"
                className="w-60 sm:w-72 lg:w-[340px] h-auto object-contain drop-shadow-[0_16px_26px_rgba(21,19,17,0.14)] select-none"
                draggable={false}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================================
          SUBTLE TORN TERRACOTTA BOTTOM EDGE + DIRECTOR LINE ORIGIN
         ===================================================================== */}
      <div className="relative z-10 w-full leading-none">
        {/* Whisper capability tags */}
        <p className="mb-3 px-4 text-center font-hand text-lg sm:text-xl text-espresso-muted">
          • Product & UI/UX Systems <span className="mx-2 opacity-40">|</span>{" "}
          Workflows <span className="mx-2 opacity-40">|</span> Front-End{" "}
          <span className="mx-2 opacity-40">|</span> Hyderabad •
        </p>

        {/* Director Line Starting Point Dropping Into the Timeline Below! */}
        <div
          aria-hidden="true"
          className="mx-auto flex flex-col items-center pointer-events-none"
        >
          <span className="size-2.5 rounded-full bg-terracotta" />
          <span className="h-7 w-[2.5px] bg-terracotta" />
        </div>

        {/* Soft Torn Terracotta Paper Transition */}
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
