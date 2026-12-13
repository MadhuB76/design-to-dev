import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Eraser,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

/**
 * Madhu's 4 Favorite Song Cartridges
 * Each cartridge snaps into the brushed-metal iPod Classic and shifts its metallic screen accent & Web Audio groove.
 */
const CARTRIDGES = [
  {
    id: "unwritten",
    code: "CART 01",
    title: "Unwritten",
    artist: "Natasha Bedingfield",
    mood: "Feel-Good Pop",
    accent: "#E65027",
    screenGlow: "rgba(230, 80, 39, 0.28)",
    bpm: 100,
    durationSec: 258,
    wave: "triangle",
    notes: [349.23, 440.0, 523.25, 440.0, 392.0, 493.88, 587.33, 493.88, 349.23, 440.0, 523.25, 659.25],
    bass: [174.61, 174.61, 196.0, 196.0, 146.83, 146.83],
  },
  {
    id: "aahista",
    code: "CART 02",
    title: "Aahista",
    artist: "Laila Majnu · Hindi Soul",
    mood: "Slow & Soulful",
    accent: "#D4844A",
    screenGlow: "rgba(212, 132, 74, 0.28)",
    bpm: 74,
    durationSec: 294,
    wave: "sine",
    notes: [293.66, 349.23, 440.0, 415.3, 349.23, 329.63, 293.66, 261.63, 293.66, 349.23, 392.0, 349.23],
    bass: [146.83, 146.83, 130.81, 130.81, 116.54, 116.54],
  },
  {
    id: "urike-urike",
    code: "CART 03",
    title: "Urike Urike",
    artist: "Telugu Love",
    mood: "Warm & Breezy",
    accent: "#2D8C7A",
    screenGlow: "rgba(45, 140, 122, 0.28)",
    bpm: 86,
    durationSec: 242,
    wave: "triangle",
    notes: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0],
    bass: [196.0, 196.0, 164.81, 164.81, 130.81, 146.83],
  },
  {
    id: "enemy",
    code: "CART 04",
    title: "Enemy",
    artist: "Arcane · Imagine Dragons",
    mood: "Electric Pulse",
    accent: "#D9363E",
    screenGlow: "rgba(217, 54, 62, 0.30)",
    bpm: 114,
    durationSec: 173,
    wave: "sawtooth",
    notes: [185.0, 220.0, 277.18, 246.94, 185.0, 220.0, 329.63, 277.18, 185.0, 246.94, 220.0, 185.0],
    bass: [92.5, 92.5, 110.0, 110.0, 123.47, 92.5],
  },
];

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/**
 * Modern Golden-Ratio (1.618 : 1) "Beyond the Screen" Section
 * - Left (1.618fr): Realistic Brushed-Metal Classic iPod + Continuous Draping Earphone Wire
 *   sweeping organically across the entire card (3.5mm gold-ring plug -> cable -> working inline remote ->
 *   Y-splitter -> sculpted retro angled earbuds) + 4 clickable Song Cartridges
 * - Right (1fr, stacked 1.618 : 1): Live Desk Doodle Canvas + Cryptic 24 FPS Motion Sneak-Peek
 * - Strictly 2 fonts (Cabin Sketch + Plus Jakarta Sans), zero italics, zero years, zero locations
 */
export default function HumanPersonalBento() {
  const [activeCartIdx, setActiveCartIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [elapsed, setElapsed] = useState(18);
  const [remoteFlash, setRemoteFlash] = useState("");

  const audioCtxRef = useRef(null);
  const stepTimerRef = useRef(null);
  const noteStepRef = useRef(0);
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  // Interactive Desk Doodle Canvas
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });
  const [inkColor, setInkColor] = useState("#E65027");

  const currentCart = CARTRIDGES[activeCartIdx];

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) window.clearInterval(stepTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (stepTimerRef.current) {
      window.clearInterval(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    if (!isPlaying) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    const stepMs = Math.round((60 / currentCart.bpm) * 500);

    const triggerNote = () => {
      const vol = volumeRef.current;
      if (vol <= 0.01) return;
      const now = ctx.currentTime;
      const idx = noteStepRef.current;
      const freq = currentCart.notes[idx % currentCart.notes.length];
      const bassFreq = currentCart.bass[Math.floor(idx / 2) % currentCart.bass.length];
      noteStepRef.current += 1;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(currentCart.id === "enemy" ? 950 : 1200, now);

      const gain = ctx.createGain();
      const peak = 0.055 * vol;
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peak), now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + (stepMs / 1000) * 1.45);

      const osc = ctx.createOscillator();
      osc.type = currentCart.wave;
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (stepMs / 1000) * 1.5);

      if (idx % 2 === 0) {
        const bGain = ctx.createGain();
        bGain.gain.setValueAtTime(0.0005, now);
        bGain.gain.exponentialRampToValueAtTime(Math.max(0.001, 0.045 * vol), now + 0.02);
        bGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.38);

        const bOsc = ctx.createOscillator();
        bOsc.type = "sine";
        bOsc.frequency.setValueAtTime(bassFreq, now);
        bOsc.connect(bGain);
        bGain.connect(ctx.destination);
        bOsc.start(now);
        bOsc.stop(now + 0.42);
      }
    };

    triggerNote();
    stepTimerRef.current = window.setInterval(triggerNote, stepMs);

    return () => {
      if (stepTimerRef.current) {
        window.clearInterval(stepTimerRef.current);
        stepTimerRef.current = null;
      }
    };
  }, [isPlaying, currentCart]);

  useEffect(() => {
    if (!isPlaying) return;
    const t = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= currentCart.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [isPlaying, currentCart.durationSec]);

  const pingRemote = (label) => {
    setRemoteFlash(label);
    window.setTimeout(() => setRemoteFlash(""), 900);
  };

  const selectCartridge = (idx, autoPlay = true) => {
    setActiveCartIdx(idx);
    noteStepRef.current = 0;
    setElapsed(0);
    if (autoPlay) setIsPlaying(true);
    pingRemote(`LOADED ${CARTRIDGES[idx].title.toUpperCase()}`);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => {
      pingRemote(!prev ? "PLAYING" : "PAUSED");
      return !prev;
    });
  };

  const nextTrack = () => {
    const next = (activeCartIdx + 1) % CARTRIDGES.length;
    selectCartridge(next, isPlaying);
  };

  const prevTrack = () => {
    const prev = (activeCartIdx - 1 + CARTRIDGES.length) % CARTRIDGES.length;
    selectCartridge(prev, isPlaying);
  };

  const adjustVolume = (delta) => {
    setVolume((v) => {
      const next = Math.max(0, Math.min(1, Math.round((v + delta) * 10) / 10));
      pingRemote(`VOL ${Math.round(next * 100)}%`);
      return next;
    });
  };

  // Desk Sketchpad Canvas
  const seedCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    ctx.strokeStyle = "rgba(230, 80, 39, 0.42)";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(36, 36, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 33, 1.5, 0, Math.PI * 2);
    ctx.arc(40, 33, 1.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(36, 37, 5.5, 0.2, Math.PI - 0.2);
    ctx.stroke();
  };

  useEffect(() => {
    seedCanvas();
    const onResize = () => seedCanvas();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const getLocalCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    lastPtRef.current = getLocalCoords(e);
  };

  const moveDraw = (e) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const pt = getLocalCoords(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPtRef.current = pt;
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const progressPct = Math.min(100, (elapsed / currentCart.durationSec) * 100);

  return (
    <section
      id="personal-hobbies"
      aria-label="Beyond the screen"
      className="reel-cream-paper relative py-20 sm:py-28 text-espresso overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Clean Minimal Editorial Header */}
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-10 sm:pb-12 border-b border-espresso/12">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta">
              Beyond the Screen
            </p>
            <h2 className="mt-2 font-sketch text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-espresso leading-[0.98]">
              Desk Toys &amp; Soundtracks
            </h2>
          </div>

          <p className="max-w-sm font-sans text-xs sm:text-sm font-medium leading-relaxed text-espresso-muted">
            Snap a cartridge into the metallic player, test the wired earphone controls, or leave a quick doodle on my desk.
          </p>
        </header>

        {/* =================================================================
            STRICT GOLDEN RATIO (1.618fr : 1fr) MODERN BENTO GRID
           ================================================================= */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-6 lg:gap-7 items-stretch">
          {/* ===============================================================
              LEFT MAJOR COLUMN (1.618fr):
              REALISTIC BRUSHED-METAL CLASSIC iPOD + DRAPING FULL-CARD EARPHONE WIRE + CARTRIDGES
             =============================================================== */}
          <div className="relative flex flex-col justify-between rounded-3xl border border-espresso/15 bg-cream-card p-6 sm:p-8 shadow-paper overflow-hidden">
            {/* CONTINUOUS DRAPING EARPHONE WIRE + TRUE-TO-LIFE SCULPTED CLASSIC EARPODS (Desktop/Tablet) */}
            <svg
              viewBox="0 0 760 560"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute inset-0 h-full w-full z-0"
              fill="none"
            >
              <defs>
                {/* Soft desk shadow beneath cable & sculpted EarPods */}
                <filter id="cordShadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="4" stdDeviation="3.2" floodColor="#151311" floodOpacity="0.18" />
                </filter>
                <filter id="earpodShadow" x="-25%" y="-25%" width="160%" height="160%">
                  <feDropShadow dx="1" dy="6" stdDeviation="4" floodColor="#151311" floodOpacity="0.24" />
                </filter>
                {/* 3D cylindrical pearlescent white-chrome stem shading */}
                <linearGradient id="earpodStem" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#D6D2C9" />
                  <stop offset="32%" stopColor="#FFFFFF" />
                  <stop offset="68%" stopColor="#F2EFE8" />
                  <stop offset="100%" stopColor="#A6A096" />
                </linearGradient>
                {/* 3D sculpted EarPod head dome specular shading */}
                <radialGradient id="earpodDome" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="52%" stopColor="#F4F1EA" />
                  <stop offset="84%" stopColor="#D5D0C6" />
                  <stop offset="100%" stopColor="#ABA59B" />
                </radialGradient>
                {/* Fine metallic speaker mesh pattern */}
                <pattern id="speakerMesh" width="3" height="3" patternUnits="userSpaceOnUse">
                  <rect width="3" height="3" fill="#1C1A18" />
                  <circle cx="1.5" cy="1.5" r="0.6" fill="#4B4641" />
                </pattern>
              </defs>

              {/* Continuous connected earphone cord: emerges straight from the 3.5mm plug (x=244, y=132),
                  arches gracefully into the working Inline Remote pill (y=212), exits to the molded Y-splitter,
                  and terminates into two realistically sculpted classic wired EarPods! */}
              <g filter="url(#cordShadow)">
                {/* Segment 1: Top of 3.5mm plug -> sweeping desk arch -> left side of Inline Remote */}
                <path
                  d="M 244 132 C 244 96, 330 88, 354 140 C 374 184, 366 212, 412 212"
                  stroke="#2B2724"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 244 132 C 244 96, 330 88, 354 140 C 374 184, 366 212, 412 212"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Segment 2: Right side of Inline Remote -> Y-splitter at (636, 212) */}
                <path
                  d="M 556 212 C 590 212, 610 212, 636 212"
                  stroke="#2B2724"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 556 212 C 590 212, 610 212, 636 212"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Molded Y-Splitter Sleeve + Terracotta Band */}
                <rect
                  x="628"
                  y="206"
                  width="18"
                  height="12"
                  rx="5"
                  fill="#2E2A27"
                  stroke="#151311"
                  strokeWidth="1.4"
                />
                <rect x="633" y="207" width="3" height="10" rx="1" fill="#E65027" />

                {/* Upper EarPod Branch -> feeds cleanly into bottom of Upper EarPod stem */}
                <path
                  d="M 644 208 C 662 178, 666 154, 682 140"
                  stroke="#2B2724"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Lower EarPod Branch -> feeds cleanly into bottom of Lower EarPod stem above CART 02 */}
                <path
                  d="M 644 215 C 662 224, 676 226, 690 226"
                  stroke="#2B2724"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>

              {/* REALISTIC SCULPTED CLASSIC EARPOD #1 (LEFT — resting angled up-right) */}
              <g filter="url(#earpodShadow)" transform="translate(682, 138) rotate(22)">
                {/* Live acoustic wave ripples when playing */}
                {isPlaying && (
                  <g opacity="0.72">
                    <path
                      d="M 27 -27 C 33 -23, 33 -13, 27 -9"
                      stroke={currentCart.accent}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 33 -31 C 41 -25, 41 -11, 33 -5"
                      stroke={currentCart.accent}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.55"
                    />
                  </g>
                )}
                {/* Molded flexible rubber strain-relief boot where cord enters */}
                <path
                  d="M -2.6 4 L -3.4 -4 L 3.4 -4 L 2.6 4 Z"
                  fill="#2B2724"
                  stroke="#151311"
                  strokeWidth="0.9"
                />
                {/* Metallic terracotta ring accent at stem base */}
                <rect x="-3.8" y="-7" width="7.6" height="3" rx="1.2" fill="#E65027" />
                {/* Tapered 3D pearlescent cylindrical EarPod stem */}
                <path
                  d="M -3.8 -7 L -4.4 -25 C -4.4 -28, 4.4 -28, 4.4 -25 L 3.8 -7 Z"
                  fill="url(#earpodStem)"
                  stroke="#3A3531"
                  strokeWidth="1.25"
                />
                {/* Subtle stem microphone pinhole */}
                <circle cx="0" cy="-14" r="0.9" fill="#4A453F" opacity="0.65" />
                {/* Sculpted asymmetric classic EarPod acoustic head (ergonomic curved nozzle + dome) */}
                <path
                  d="M -4.8 -24 C -10 -26, -11.5 -34, -7.5 -40 C -3 -46, 6 -47, 13.5 -42 C 21 -37, 25 -30, 23.5 -22 C 22 -14.5, 14 -12, 7.5 -16 C 4.5 -18, 4.4 -21, 4.4 -24 Z"
                  fill="url(#earpodDome)"
                  stroke="#2B2724"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Inner ergonomic contour highlight crease */}
                <path
                  d="M -4 -37 C 1 -41, 8 -40, 12 -36"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                {/* Recessed angled ear-canal speaker nozzle with fine mesh grille */}
                <ellipse
                  cx="16.5"
                  cy="-24.5"
                  rx="5.2"
                  ry="8.4"
                  transform="rotate(-14 16.5 -24.5)"
                  fill="url(#speakerMesh)"
                  stroke="#3A3531"
                  strokeWidth="1.2"
                />
                {/* Side acoustic bass-port slot (signature real EarPod detail) */}
                <rect
                  x="0.5"
                  y="-33.5"
                  width="2.4"
                  height="7.5"
                  rx="1.2"
                  transform="rotate(-12 1.7 -29.8)"
                  fill="#23201E"
                />
                {/* Rear micro-acoustic vent dot */}
                <circle cx="-5.5" cy="-31.5" r="1.4" fill="#3A3531" opacity="0.7" />
              </g>

              {/* REALISTIC SCULPTED CLASSIC EARPOD #2 (RIGHT — resting cleanly above CART 02) */}
              <g filter="url(#earpodShadow)" transform="translate(692, 224) rotate(78)">
                {isPlaying && (
                  <g opacity="0.72">
                    <path
                      d="M 27 -27 C 33 -23, 33 -13, 27 -9"
                      stroke={currentCart.accent}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 33 -31 C 41 -25, 41 -11, 33 -5"
                      stroke={currentCart.accent}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.55"
                    />
                  </g>
                )}
                <path
                  d="M -2.6 4 L -3.4 -4 L 3.4 -4 L 2.6 4 Z"
                  fill="#2B2724"
                  stroke="#151311"
                  strokeWidth="0.9"
                />
                <rect x="-3.8" y="-7" width="7.6" height="3" rx="1.2" fill="#E65027" />
                <path
                  d="M -3.8 -7 L -4.4 -25 C -4.4 -28, 4.4 -28, 4.4 -25 L 3.8 -7 Z"
                  fill="url(#earpodStem)"
                  stroke="#3A3531"
                  strokeWidth="1.25"
                />
                <circle cx="0" cy="-14" r="0.9" fill="#4A453F" opacity="0.65" />
                <path
                  d="M -4.8 -24 C -10 -26, -11.5 -34, -7.5 -40 C -3 -46, 6 -47, 13.5 -42 C 21 -37, 25 -30, 23.5 -22 C 22 -14.5, 14 -12, 7.5 -16 C 4.5 -18, 4.4 -21, 4.4 -24 Z"
                  fill="url(#earpodDome)"
                  stroke="#2B2724"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M -4 -37 C 1 -41, 8 -40, 12 -36"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <ellipse
                  cx="16.5"
                  cy="-24.5"
                  rx="5.2"
                  ry="8.4"
                  transform="rotate(-14 16.5 -24.5)"
                  fill="url(#speakerMesh)"
                  stroke="#3A3531"
                  strokeWidth="1.2"
                />
                <rect
                  x="0.5"
                  y="-33.5"
                  width="2.4"
                  height="7.5"
                  rx="1.2"
                  transform="rotate(-12 1.7 -29.8)"
                  fill="#23201E"
                />
                <circle cx="-5.5" cy="-31.5" r="1.4" fill="#3A3531" opacity="0.7" />
              </g>
            </svg>

            {/* Top Header Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  Brushed-Metal Pocket Player
                </span>
                <h3 className="mt-1 font-sketch text-2xl sm:text-3xl font-bold text-espresso leading-none">
                  On Heavy Rotation
                </h3>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-espresso/15 bg-cream/95 px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-espresso shadow-xs backdrop-blur-xs">
                {volume === 0 ? (
                  <VolumeX className="size-3.5 text-terracotta" />
                ) : (
                  <Volume2 className="size-3.5 text-terracotta" />
                )}
                <span>{remoteFlash || `${Math.round(volume * 100)}% VOL`}</span>
              </div>
            </div>

            {/* CENTER STAGE: BRUSHED-METAL iPOD CLASSIC + WORKING INLINE EARPHONE REMOTE + CARTRIDGE DECK */}
            <div className="relative z-10 my-6 grid grid-cols-1 md:grid-cols-[auto_1fr] items-center gap-6 sm:gap-8">
              {/* REALISTIC BRUSHED ANODIZED METALLIC CLASSIC iPOD */}
              <div className="mx-auto md:mx-0 relative pt-4">
                {/* 3.5mm Gold-Ringed TRS Audio Plug Seated Cleanly Into Top Jack of iPod! */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-11 flex flex-col items-center z-20"
                >
                  {/* Molded black cord strain relief boot */}
                  <span className="h-2.5 w-2.5 rounded-t-sm bg-[#2B2724]" />
                  {/* Anodized terracotta/gunmetal plug barrel */}
                  <span className="h-3.5 w-4 rounded-t-[3px] border border-espresso/70 bg-gradient-to-r from-[#57524C] via-[#9C968D] to-[#3B3732]" />
                  {/* Machined metallic jack collar flush against top of iPod */}
                  <span className="h-1 w-5 rounded-full bg-gradient-to-r from-[#D6A354] via-[#F2D28B] to-[#9B6E2A]" />
                </div>

                {/* Brushed Anodized Gunmetal-Titanium Body */}
                <div
                  className="relative w-[238px] sm:w-[254px] rounded-[30px] p-4 border border-[#5B564F]"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px), linear-gradient(145deg, #E3DFD8 0%, #BDB7AC 26%, #D7D2C9 48%, #8F897F 78%, #ABA59B 100%)",
                    boxShadow:
                      "0 22px 42px rgba(21,19,17,0.28), inset 0 2px 1px rgba(255,255,255,0.8), inset 0 -3px 6px rgba(21,19,17,0.28)",
                  }}
                >
                  {/* Cartridge-Reactive Colored Top Accent Strip */}
                  <div
                    className="mx-auto mb-3 h-1.5 w-16 rounded-full transition-colors duration-300 shadow-inner"
                    style={{ backgroundColor: currentCart.accent }}
                  />

                  {/* Recessed Glossy Color LCD Display */}
                  <div
                    className="relative rounded-xl border-[3px] border-[#262320] bg-[#131514] p-3.5 text-cream overflow-hidden"
                    style={{
                      boxShadow: `inset 0 0 26px ${currentCart.screenGlow}, 0 2px 6px rgba(0,0,0,0.35)`,
                    }}
                  >
                    {/* Subtle diagonal glass reflection across LCD */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-8 -right-8 h-24 w-36 rotate-[24deg] bg-gradient-to-b from-white/12 to-transparent"
                    />

                    {/* Top LCD status strip */}
                    <div className="relative z-10 flex items-center justify-between border-b border-cream/15 pb-1.5 font-sans text-[9px] font-bold uppercase tracking-wider text-cream/70">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: currentCart.accent }}
                        />
                        {currentCart.code}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-extrabold"
                        style={{ color: currentCart.accent }}
                      >
                        <span
                          className={`size-1.5 rounded-full ${
                            isPlaying ? "animate-pulse" : "opacity-40"
                          }`}
                          style={{ backgroundColor: currentCart.accent }}
                        />
                        {isPlaying ? "PLAYING" : "PAUSED"}
                      </span>
                    </div>

                    {/* Now Playing Info + Color-Matched Equalizer */}
                    <div className="relative z-10 mt-2.5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-sketch text-xl font-bold text-cream leading-tight truncate">
                          {currentCart.title}
                        </p>
                        <p className="mt-0.5 font-sans text-[10px] font-medium text-cream/70 truncate">
                          {currentCart.artist}
                        </p>
                        <span
                          className="mt-1.5 inline-block rounded px-1.5 py-0.5 font-sans text-[8px] font-bold uppercase tracking-wider text-white"
                          style={{ backgroundColor: currentCart.accent }}
                        >
                          {currentCart.mood}
                        </span>
                      </div>

                      {/* Animated Equalizer Bars */}
                      <div
                        aria-hidden="true"
                        className="flex items-end gap-[3px] h-9 pb-0.5 shrink-0"
                      >
                        {[0.65, 1, 0.45, 0.85, 0.55].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={
                              isPlaying
                                ? {
                                    scaleY: [0.25, h, 0.4, Math.min(1, h + 0.15), 0.3],
                                  }
                                : { scaleY: 0.2 }
                            }
                            transition={{
                              duration: 0.65 + i * 0.12,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            style={{
                              originY: 1,
                              backgroundColor: currentCart.accent,
                            }}
                            className="h-full w-1 rounded-full"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative z-10 mt-3">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream/15">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progressPct}%`,
                            backgroundColor: currentCart.accent,
                          }}
                        />
                      </div>
                      <div className="mt-1 flex items-center justify-between font-sans text-[9px] font-semibold text-cream/55">
                        <span>{formatTime(elapsed)}</span>
                        <span>-{formatTime(Math.max(0, currentCart.durationSec - elapsed))}</span>
                      </div>
                    </div>
                  </div>

                  {/* Machined Satin-Dark Metallic Click Wheel */}
                  <div
                    className="relative mx-auto mt-4 flex size-36 items-center justify-center rounded-full border border-[#5B564F]"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, #3A3633 0%, #23201E 65%, #171513 100%)",
                      boxShadow:
                        "inset 0 2px 5px rgba(255,255,255,0.14), 0 4px 12px rgba(0,0,0,0.22)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => adjustVolume(0.1)}
                      aria-label="Increase volume on iPod wheel"
                      className="absolute top-2.5 font-sans text-[9px] font-extrabold uppercase tracking-widest text-cream/75 hover:text-terracotta transition-colors"
                    >
                      VOL +
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause music" : "Play music"}
                      className="absolute bottom-2.5 text-cream/75 hover:text-terracotta transition-colors"
                    >
                      {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={prevTrack}
                      aria-label="Previous cartridge"
                      className="absolute left-3 text-cream/75 hover:text-terracotta transition-colors"
                    >
                      <SkipBack className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTrack}
                      aria-label="Next cartridge"
                      className="absolute right-3 text-cream/75 hover:text-terracotta transition-colors"
                    >
                      <SkipForward className="size-3.5" />
                    </button>

                    {/* Brushed Metallic Center Select Button */}
                    <button
                      type="button"
                      onClick={togglePlay}
                      data-cursor={isPlaying ? "PAUSE" : "PLAY"}
                      aria-label={isPlaying ? "Pause track" : "Play track"}
                      className="flex size-14 items-center justify-center rounded-full border-2 text-espresso transition-all active:scale-95"
                      style={{
                        background:
                          "linear-gradient(145deg, #ECE8E0 0%, #C5BFB4 55%, #A6A096 100%)",
                        borderColor: isPlaying ? currentCart.accent : "#5B564F",
                        boxShadow: isPlaying
                          ? `0 0 14px ${currentCart.screenGlow}, inset 0 1px 2px rgba(255,255,255,0.8)`
                          : "inset 0 1px 2px rgba(255,255,255,0.8)",
                      }}
                    >
                      {isPlaying ? (
                        <Pause className="size-5 fill-current" />
                      ) : (
                        <Play className="size-5 fill-current translate-x-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT OF iPOD: WORKING INLINE EARPHONE REMOTE ON THE CORD + 4 CLICKABLE CARTRIDGES */}
              <div className="flex flex-col justify-between gap-6">
                {/* Inline Wired Earphone Remote Capsule Sitting Directly on the Draped Cable */}
                <div className="flex flex-col items-start md:items-center gap-2 pt-2 md:pt-7 md:pr-16">
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-espresso-muted">
                      Inline Earphone Remote
                    </span>
                    <span
                      className="font-sans text-[10px] font-bold"
                      style={{ color: currentCart.accent }}
                    >
                      {isPlaying ? "● Live" : "Tap ⏯"}
                    </span>
                  </div>

                  <div
                    role="group"
                    aria-label="Wired earphone inline controls"
                    className="inline-flex items-center gap-1 rounded-full border-2 border-[#3A3531] px-2.5 py-1.5 shadow-[0_8px_18px_rgba(21,19,17,0.18)]"
                    style={{
                      background:
                        "linear-gradient(180deg, #F6F3EC 0%, #DCD7CD 100%)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => adjustVolume(0.1)}
                      aria-label="Earphone remote volume up"
                      data-cursor="VOL +"
                      className="flex size-8 items-center justify-center rounded-full font-sans text-sm font-extrabold text-espresso hover:bg-terracotta hover:text-white transition-colors active:scale-90"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Earphone remote play or pause"
                      data-cursor={isPlaying ? "PAUSE" : "PLAY"}
                      className="flex h-8 px-3.5 items-center justify-center rounded-full bg-espresso text-cream hover:bg-terracotta transition-colors active:scale-90"
                    >
                      {isPlaying ? (
                        <Pause className="size-3.5 fill-current" />
                      ) : (
                        <Play className="size-3.5 fill-current translate-x-[1px]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => adjustVolume(-0.1)}
                      aria-label="Earphone remote volume down"
                      data-cursor="VOL -"
                      className="flex size-8 items-center justify-center rounded-full font-sans text-sm font-extrabold text-espresso hover:bg-terracotta hover:text-white transition-colors active:scale-90"
                    >
                      –
                    </button>
                  </div>
                </div>

                {/* 4 CLICKABLE RETRO SONG CARTRIDGES */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-espresso-muted">
                      Mix Cartridges · Click to Snap In
                    </span>
                    <span className="font-sans text-[10px] font-bold text-espresso/50">
                      0{activeCartIdx + 1} / 04
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {CARTRIDGES.map((cart, idx) => {
                      const loaded = idx === activeCartIdx;
                      return (
                        <button
                          key={cart.id}
                          type="button"
                          onClick={() => selectCartridge(idx, true)}
                          data-cursor="LOAD"
                          className={`group relative flex flex-col text-left rounded-xl border-2 p-3 transition-all duration-200 ${
                            loaded
                              ? "border-espresso bg-espresso text-cream -translate-y-0.5 shadow-md"
                              : "border-espresso/15 bg-cream/92 text-espresso hover:border-terracotta hover:-translate-y-0.5"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span
                              className="h-1.5 w-8 rounded-full"
                              style={{ backgroundColor: cart.accent }}
                            />
                            <span
                              className="font-sans text-[9px] font-bold uppercase tracking-wider"
                              style={{
                                color: loaded ? cart.accent : "rgba(21,19,17,0.45)",
                              }}
                            >
                              {loaded ? "LOADED" : cart.code}
                            </span>
                          </div>

                          <p className="mt-2 font-sketch text-lg font-bold leading-tight truncate w-full">
                            {cart.title}
                          </p>
                          <p
                            className={`mt-0.5 font-sans text-[10px] font-medium truncate w-full ${
                              loaded ? "text-cream/70" : "text-espresso-muted"
                            }`}
                          >
                            {cart.artist}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Footer Note Inside iPod Tile */}
            <div className="relative z-10 flex items-center justify-between border-t border-espresso/10 pt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso/55">
              <span>Unwritten · Aahista · Urike Urike · Enemy</span>
              <span>Interactive Synth Loop</span>
            </div>
          </div>

          {/* ===============================================================
              RIGHT MINOR COLUMN (1fr): STACKED IN GOLDEN RATIO (1.618fr : 1fr)
              1) Live Desk Doodle Canvas
              2) Cryptic Future Animated Videos Sneak-Peek Card
             =============================================================== */}
          <div className="grid grid-cols-1 lg:grid-rows-[1.618fr_1fr] gap-6 lg:gap-7">
            {/* TOP (1.618fr): LIVE INTERACTIVE DESK DOODLE CANVAS */}
            <div className="flex flex-col rounded-3xl border border-espresso/15 bg-cream-card p-5 sm:p-6 shadow-paper">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
                    Open Sketchpad
                  </span>
                  <h3 className="mt-0.5 font-sketch text-2xl font-bold text-espresso leading-none">
                    Doodle on My Desk
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {["#E65027", "#151311", "#2D8C7A"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setInkColor(c)}
                      aria-label={`Select ink color ${c}`}
                      className={`size-5 rounded-full border-2 transition-transform ${
                        inkColor === c
                          ? "border-espresso scale-125"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={seedCanvas}
                    aria-label="Clear sketchpad"
                    data-cursor="CLEAR"
                    className="ml-1 inline-flex size-7 items-center justify-center rounded-full border border-espresso/15 bg-cream text-espresso/70 hover:border-terracotta hover:text-terracotta transition-colors"
                  >
                    <Eraser className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 relative flex-1 min-h-[210px] rounded-2xl border border-dashed border-espresso/20 bg-cream/65 overflow-hidden">
                <canvas
                  ref={canvasRef}
                  onPointerDown={startDraw}
                  onPointerMove={moveDraw}
                  onPointerUp={endDraw}
                  onPointerCancel={endDraw}
                  data-cursor="DRAW"
                  className="h-full w-full touch-none cursor-crosshair block"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-3 font-sans text-[10px] font-semibold uppercase tracking-widest text-espresso/35">
                  Drag to sketch
                </span>
              </div>
            </div>

            {/* BOTTOM (1fr): CRYPTIC FUTURE MOTION / ANIMATED VIDEOS SNEAK-PEEK */}
            <div className="relative flex flex-col justify-between rounded-3xl border border-espresso bg-espresso p-5 sm:p-6 text-cream shadow-paper overflow-hidden">
              <div
                aria-hidden="true"
                className="flex items-center justify-between gap-2 opacity-25"
              >
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-3 rounded-[2px] bg-cream" />
                ))}
              </div>

              <div className="my-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-terracotta">
                    <span className="size-2 rounded-full bg-terracotta animate-pulse" />
                    <span>24 FPS · Coming Eventually</span>
                  </div>
                  <h3 className="mt-1.5 font-sketch text-2xl sm:text-3xl font-bold text-cream leading-tight">
                    Something Is Moving
                  </h3>
                  <p className="mt-1 font-sans text-xs font-medium text-cream/65 leading-relaxed">
                    Sketches learning how to walk — quietly cooking frame by frame. Not spoiling it yet.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="relative shrink-0 flex size-20 items-center justify-center rounded-2xl border border-cream/15 bg-cream/[0.04] overflow-hidden"
                >
                  <svg viewBox="0 0 80 80" className="size-16" fill="none">
                    <path
                      d="M14 58 Q40 14 66 58"
                      stroke="rgba(250,247,240,0.22)"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="6"
                      fill="#E65027"
                      animate={{
                        cx: [16, 40, 64, 40, 16],
                        cy: [56, 22, 56, 22, 56],
                        scale: [0.9, 1.15, 0.9, 1.15, 0.9],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="6"
                      stroke="#FAF7F0"
                      strokeWidth="1.6"
                      opacity="0.45"
                      animate={{
                        cx: [16, 40, 64, 40, 16],
                        cy: [56, 22, 56, 22, 56],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: 0.16,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="flex items-center justify-between gap-2 opacity-25"
              >
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-3 rounded-[2px] bg-cream" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
