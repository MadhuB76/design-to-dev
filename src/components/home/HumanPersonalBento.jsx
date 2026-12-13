import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Code2,
  Coffee,
  Dumbbell,
  Eraser,
  Flame,
  Music,
  PenTool,
  RotateCw,
} from "lucide-react";
import meDoodle from "../../assets/medoodle.svg";
import { readingCorner, vinylTracks } from "../../data/archiveData";

const HOBBY_CARDS = [
  {
    id: "cooking",
    title: "Midnight Cooking",
    icon: Flame,
    tilt: -3,
    note: "Dialing spices by instinct with zero recipe tabs open.",
    detail: "Hands-on prototyping you can actually taste.",
  },
  {
    id: "gym",
    title: "Gym & Iron",
    icon: Dumbbell,
    tilt: -1,
    note: "Heavy barbells after 8 hours in Figma.",
    detail: "Fastest mental cache reset I know.",
  },
  {
    id: "sketching",
    title: "Napkin Sketching",
    icon: PenTool,
    tilt: 1.5,
    note: "0.5mm fineliner doodles before touching a screen.",
    detail: "Messy lines make thinking honest.",
  },
  {
    id: "coding",
    title: "2 AM Front-End",
    icon: Code2,
    tilt: -2,
    note: "Auditing concentric 2px radii in React & CSS.",
    detail: "Designs should survive real code.",
  },
  {
    id: "cycling",
    title: "Evening Cycling",
    icon: Bike,
    tilt: 2.5,
    note: "Unplanned city routes & noticing shopfront type.",
    detail: "Best ideas arrive mid-pedal.",
  },
];

// Gentle Web Audio lo-fi chord pads (Dm9, G13, Cmaj9, Am7)
const LOFI_PADS = [
  { label: "Dm9", freqs: [146.83, 220.0, 261.63, 329.63] },
  { label: "G13", freqs: [196.0, 246.94, 329.63, 349.23] },
  { label: "Cmaj9", freqs: [130.81, 196.0, 246.94, 293.66] },
  { label: "Am7", freqs: [220.0, 261.63, 329.63, 392.0] },
];

/**
 * Awwwards-Inspired Human Personal Section ("Outside of Figma")
 * Intuitive, tactile micro-interactions with genuine human warmth:
 * 1) Interactive Fanned Hobby Cards + Madhu's own `medoodle.svg` panorama + "Pour Lemon Tea" counter
 * 2) Live Scratch-Sketchpad `<canvas>` ("Doodle on my desk")
 * 3) Sliding Vinyl Sleeve + 4-Pad Lo-Fi Chord Synth
 * 4) Live Hyderabad (IST) Desk Clock & Dog-Eared Book Quote Switcher
 */
export default function HumanPersonalBento() {
  const [selectedHobby, setSelectedHobby] = useState(HOBBY_CARDS[0]);
  const [teaCups, setTeaCups] = useState(3);
  const [teaPing, setTeaPing] = useState(false);

  // Live Hyderabad IST clock
  const [istTime, setIstTime] = useState("");
  const [istStatus, setIstStatus] = useState("Refining flows & sipping tea");

  // Interactive Canvas Sketchpad
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });
  const [inkColor, setInkColor] = useState("#E65027");

  // Vinyl & Lo-fi Chord Synth
  const [trackIdx, setTrackIdx] = useState(0);
  const [activePad, setActivePad] = useState(null);
  const audioCtxRef = useRef(null);

  // Book quote switcher
  const [bookIdx, setBookIdx] = useState(0);

  // Ticking Hyderabad Clock (Asia/Kolkata)
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setIstTime(formatted);

        const hour24 = Number(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kolkata",
            hour: "numeric",
            hour12: false,
          }).format(now),
        );
        if (hour24 >= 0 && hour24 < 6) {
          setIstStatus("Probably auditing a 2px corner radius or sleeping");
        } else if (hour24 >= 6 && hour24 < 9) {
          setIstStatus("Morning tea & quiet reading");
        } else if (hour24 >= 9 && hour24 < 18) {
          setIstStatus("Deep in product workflows & Figma");
        } else if (hour24 >= 18 && hour24 < 21) {
          setIstStatus("Gym session or evening cycle around Hyderabad");
        } else {
          setIstStatus("Cooking something good & spinning lo-fi");
        }
      } catch {
        setIstTime("IST · UTC+5:30");
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Initialize Sketchpad Canvas with a welcoming little hand-drawn prompt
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

    // Draw a subtle friendly spiral/star prompt in the corner
    ctx.strokeStyle = "rgba(230, 80, 39, 0.45)";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(38, 38, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(34, 35, 1.5, 0, Math.PI * 2);
    ctx.arc(42, 35, 1.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(38, 39, 6, 0.2, Math.PI - 0.2);
    ctx.stroke();
  };

  useEffect(() => {
    seedCanvas();
  }, []);

  const getLocalCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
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

  // Play warm Web Audio chord pluck on click
  const playChordPad = (pad) => {
    setActivePad(pad.label);
    window.setTimeout(() => setActivePad(null), 500);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(780, now);
    filter.connect(master);
    master.connect(ctx.destination);

    pad.freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 1.45);
    });
  };

  const pourTea = () => {
    setTeaCups((c) => c + 1);
    setTeaPing(true);
    window.setTimeout(() => setTeaPing(false), 650);
  };

  const currentTrack = vinylTracks[trackIdx];
  const currentBook = readingCorner[bookIdx];

  return (
    <section
      id="personal-hobbies"
      aria-label="Personal space and human side"
      className="reel-cream-paper relative py-24 sm:py-32 text-espresso"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-espresso/12">
          <div>
            <span className="font-hand text-2xl sm:text-3xl text-terracotta">
              beyond the case studies ↘
            </span>
            <h2 className="mt-1 text-4xl sm:text-6xl font-extrabold tracking-tight text-espresso leading-[1.02]">
              The human{" "}
              <span className="font-serif italic font-normal text-terracotta">
                behind the screen.
              </span>
            </h2>
          </div>

          {/* Interactive "Feed My Habit" Lemon Tea Button (Awwwards pattern!) */}
          <button
            type="button"
            onClick={pourTea}
            data-cursor="POUR TEA"
            className="group relative self-start md:self-auto inline-flex items-center gap-2.5 rounded-full border border-espresso/20 bg-cream-card px-5 py-2.5 text-xs font-semibold text-espresso shadow-sm transition-transform active:scale-95 hover:border-terracotta"
          >
            <Coffee className="size-4 text-terracotta transition-transform group-hover:-rotate-12" />
            <span>Fuel Madhu with lemon tea</span>
            <span className="rounded-full bg-terracotta px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              {teaCups} cups
            </span>
            {teaPing && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-4 font-hand text-lg text-terracotta animate-bounce"
              >
                +1 hot cup! ☕
              </span>
            )}
          </button>
        </div>

        {/* =================================================================
            AWWWARDS-STYLE INTERACTIVE HUMAN BENTO CANVAS
           ================================================================= */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* TILE 1 (7 cols): Terracotta Hobby Panorama + Fanned Hobby Polaroids */}
          <div className="lg:col-span-7 rounded-2xl reel-terracotta-paper p-6 sm:p-8 text-cream flex flex-col justify-between overflow-hidden shadow-clipping">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/80">
                01 / Off the Clock · My Real Routines
              </span>
              <span className="font-hand text-xl text-cream/90">
                tap a card to inspect
              </span>
            </div>

            {/* Madhu's Authentic Hand-Drawn Panorama Strip (`medoodle.svg`) */}
            <div className="my-5 flex justify-center">
              <img
                src={meDoodle}
                alt="Madhu's hand-drawn line art of sketching, lifting weights, cooking, coding, reading, and cycling"
                loading="lazy"
                className="w-full max-w-xl h-auto object-contain select-none"
                draggable={false}
              />
            </div>

            {/* Fanned Tactile Hobby Polaroid Deck */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {HOBBY_CARDS.map((card) => {
                const Icon = card.icon;
                const active = selectedHobby.id === card.id;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    whileHover={{ y: -6, rotate: 0 }}
                    onClick={() => setSelectedHobby(card)}
                    data-cursor="HOBBY"
                    style={{ rotate: active ? 0 : card.tilt }}
                    className={`flex flex-col items-start rounded-xl p-3 text-left transition-colors ${
                      active
                        ? "bg-espresso text-cream shadow-lg ring-2 ring-cream"
                        : "bg-cream-card text-espresso hover:bg-white shadow"
                    }`}
                  >
                    <Icon
                      className={`size-4 ${
                        active ? "text-terracotta" : "text-terracotta"
                      }`}
                    />
                    <span className="mt-2 text-xs font-bold leading-tight">
                      {card.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Selected Hobby Micro-Story */}
            <div className="mt-5 rounded-xl bg-espresso/20 backdrop-blur-xs border border-cream/20 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">
                {selectedHobby.note}
              </p>
              <span className="font-hand text-xl text-cream/90 shrink-0">
                {selectedHobby.detail}
              </span>
            </div>
          </div>

          {/* TILE 2 (5 cols): Live Interactive Doodle Scratchpad ("Draw on My Desk") */}
          <div className="lg:col-span-5 rounded-2xl border border-espresso/12 bg-cream-card p-6 flex flex-col justify-between shadow-clipping">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  02 / Interactive Sketchpad
                </span>
                <h3 className="text-lg font-bold text-espresso">
                  Leave a doodle on my desk
                </h3>
              </div>

              {/* Ink Swatches + Clear */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInkColor("#E65027")}
                  aria-label="Terracotta ink"
                  className={`size-5 rounded-full bg-terracotta transition-transform ${
                    inkColor === "#E65027" ? "scale-125 ring-2 ring-espresso" : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setInkColor("#151311")}
                  aria-label="Espresso black ink"
                  className={`size-5 rounded-full bg-espresso transition-transform ${
                    inkColor === "#151311"
                      ? "scale-125 ring-2 ring-terracotta"
                      : ""
                  }`}
                />
                <button
                  type="button"
                  onClick={seedCanvas}
                  aria-label="Clear sketchpad"
                  className="ml-1 inline-flex items-center gap-1 rounded-full border border-espresso/15 px-2.5 py-1 font-mono text-[10px] text-espresso-muted hover:border-terracotta hover:text-terracotta transition-colors"
                >
                  <Eraser className="size-3" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Live Drawing Canvas */}
            <div className="relative my-4 flex-1 min-h-[210px] rounded-xl border border-dashed border-espresso/20 bg-[#F7F4EC] overflow-hidden">
              <canvas
                ref={canvasRef}
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={endDraw}
                onPointerCancel={endDraw}
                data-cursor="DRAW ✎"
                className="h-full w-full min-h-[210px] cursor-crosshair touch-none block"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-3 font-hand text-lg text-espresso-muted/70">
                drag cursor to sketch ✎
              </span>
            </div>

            <p className="font-mono text-[11px] text-espresso-muted">
              Every project in this portfolio started on blank paper just like this.
            </p>
          </div>

          {/* TILE 3 (6 cols): Sliding Vinyl Sleeve + 4-Key Lo-Fi Chord Pad */}
          <div className="lg:col-span-6 rounded-2xl border border-espresso/12 bg-cream-card p-6 sm:p-7 shadow-clipping flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  03 / Desk Soundtrack & Lo-Fi Synth
                </span>
                <h3 className="text-lg font-bold text-espresso">
                  {currentTrack.title} —{" "}
                  <span className="font-normal text-espresso-muted">
                    {currentTrack.artist}
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  setTrackIdx((i) => (i + 1) % vinylTracks.length)
                }
                data-cursor="NEXT DISC"
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider hover:border-terracotta hover:text-terracotta transition-colors"
              >
                <Music className="size-3" />
                <span>Swap Vinyl</span>
              </button>
            </div>

            {/* Tactile Album Sleeve + Sliding Spinning Vinyl Disc */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button
                type="button"
                onClick={() =>
                  setTrackIdx((i) => (i + 1) % vinylTracks.length)
                }
                data-cursor="SPIN"
                className="group relative flex items-center pr-12 focus:outline-none shrink-0"
                aria-label="Swap spinning vinyl track"
              >
                {/* Terracotta Album Jacket */}
                <div className="relative z-10 flex size-28 flex-col justify-between rounded-lg bg-terracotta p-3 text-left text-cream shadow-md">
                  <span className="font-mono text-[9px] uppercase tracking-widest opacity-80">
                    {currentTrack.number} · {currentTrack.bpm}
                  </span>
                  <span className="font-serif italic text-xl leading-none">
                    {currentTrack.artist}
                  </span>
                </div>
                {/* Grooved Vinyl Peeking Out & Sliding Further on Hover */}
                <div
                  className="absolute left-14 z-0 flex size-26 items-center justify-center rounded-full bg-espresso shadow-md transition-transform duration-500 group-hover:translate-x-4 animate-vinyl"
                  style={{
                    backgroundImage:
                      "repeating-radial-gradient(circle at center, #151311 0px, #151311 3px, #26221E 4px, #151311 6px)",
                  }}
                >
                  <span className="size-8 rounded-full border-2 border-cream bg-terracotta" />
                </div>
              </button>

              {/* 4-Pad Interactive Lo-Fi Chord Soundboard */}
              <div className="w-full flex-1">
                <p className="font-hand text-xl text-espresso-muted mb-2">
                  “{currentTrack.moodNote}”
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {LOFI_PADS.map((pad) => (
                    <button
                      key={pad.label}
                      type="button"
                      onClick={() => playChordPad(pad)}
                      data-cursor="PLAY CHORD"
                      className={`rounded-lg border py-2.5 font-mono text-[11px] font-bold transition-all active:scale-95 ${
                        activePad === pad.label
                          ? "border-terracotta bg-terracotta text-white shadow"
                          : "border-espresso/15 bg-cream hover:border-terracotta text-espresso"
                      }`}
                    >
                      ♪ {pad.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* TILE 4 (6 cols): Live Hyderabad Clock + Dog-Eared Book Passage */}
          <div className="lg:col-span-6 rounded-2xl border border-espresso/12 bg-espresso p-6 sm:p-7 text-cream shadow-clipping flex flex-col justify-between gap-6">
            {/* Live Hyderabad Presence Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-cream/12">
              <div className="flex items-center gap-2.5">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-terracotta" />
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-cream/85">
                  Hyderabad, IN · {istTime}
                </span>
              </div>
              <span className="font-hand text-lg text-terracotta-soft">
                {istStatus}
              </span>
            </div>

            {/* Dog-Eared Reading Passage */}
            <figure className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50">
                    04 / Dog-Eared Passage
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setBookIdx((i) => (i + 1) % readingCorner.length)
                    }
                    data-cursor="NEXT QUOTE"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-terracotta-soft hover:text-white transition-colors"
                  >
                    <RotateCw className="size-3" />
                    <span>Flip Quote</span>
                  </button>
                </div>

                <blockquote className="mt-3 font-serif italic text-2xl sm:text-[1.65rem] leading-snug text-cream">
                  “{currentBook.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 pt-3 border-t border-cream/10">
                <span className="text-xs font-semibold text-cream/90">
                  <cite className="not-italic">{currentBook.title}</cite>{" "}
                  <span className="text-cream/50 font-normal">
                    — {currentBook.author}
                  </span>
                </span>
                <span className="font-hand text-lg text-terracotta-soft">
                  ✎ {currentBook.marginNote}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
