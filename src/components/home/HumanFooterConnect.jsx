import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Mail } from "lucide-react";
import { profile } from "../../data/archiveData";

/**
 * Universal Simple Abstract Golden-Ratio (1.618 : 1) Footer
 * - Used across EVERY page (Home, Projects Hub, all 4 Case Studies, Contact)
 * - Smart section links route back to Home and scroll cleanly when clicked from inner pages
 * - Zero postcard clutter, zero location, strictly © 2027, 2 fonts only
 */
export default function HumanFooterConnect() {
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 });
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleMagneticMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setMagOffset({ x: dx * 0.2, y: dy * 0.2 });
  };

  const resetMagnetic = () => setMagOffset({ x: 0, y: 0 });

  const jumpHomeSection = (hash) => {
    if (isHome) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 360);
    }
  };

  return (
    <footer
      id="connect"
      className="madhu-dark-canvas relative text-cream pt-20 pb-12 sm:pt-24 sm:pb-14 overflow-hidden border-t border-cream/10"
    >
      {/* Subtle Abstract Golden-Ratio Hairline Geometry Overlay */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        fill="none"
      >
        <line
          x1="742"
          y1="0"
          x2="742"
          y2="420"
          stroke="rgba(250, 247, 240, 0.08)"
          strokeWidth="1"
        />
        <line
          x1="742"
          y1="260"
          x2="1200"
          y2="260"
          stroke="rgba(250, 247, 240, 0.08)"
          strokeWidth="1"
        />
        <path
          d="M 742 420 A 420 420 0 0 1 1162 0"
          stroke="rgba(250, 247, 240, 0.06)"
          strokeWidth="1"
        />
        <circle cx="742" cy="260" r="3.5" fill="#E65027" opacity="0.75" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Strict Golden-Ratio Main Band (1.618fr : 1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-12 lg:gap-16 pb-14 sm:pb-16 border-b border-cream/12 items-end">
          {/* LEFT MAJOR BLOCK (1.618fr): Statement + Direct Actions */}
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/40 bg-terracotta/12 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
              <span className="size-1.5 rounded-full bg-terracotta animate-pulse" />
              Open to roles &amp; select builds
            </span>

            <h2 className="font-sketch text-4xl sm:text-6xl font-bold uppercase tracking-wide leading-[0.98] text-cream max-w-2xl">
              Good Things Start{" "}
              <span className="text-terracotta">With a Conversation.</span>
            </h2>

            <p className="max-w-lg font-sans text-sm sm:text-base font-medium leading-relaxed text-cream/65">
              Bring a messy product problem, a team opening, or an unfinished idea — let&apos;s turn chaos into calm craft.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                href={profile.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={resetMagnetic}
                animate={{ x: magOffset.x, y: magOffset.y }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                data-cursor="CALL"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg hover:bg-cream hover:text-espresso transition-colors"
              >
                <Calendar className="size-4" />
                <span>Schedule a Call</span>
                <ArrowUpRight className="size-4" />
              </motion.a>

              <Link
                to="/contact"
                data-cursor="CONTACT"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-cream hover:border-terracotta hover:bg-terracotta hover:text-white transition-colors"
              >
                <Mail className="size-4" />
                <span>Write a Note</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT MINOR BLOCK (1fr): Abstract Golden-Ratio Navigation & Social Matrix */}
          <div className="grid grid-cols-2 gap-8 lg:pl-6">
            <div>
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cream/45">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 font-sans text-sm font-semibold">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpHomeSection("timeline")}
                    className="text-cream/80 hover:text-terracotta transition-colors"
                  >
                    The Journey
                  </button>
                </li>
                <li>
                  <Link
                    to="/projects"
                    className="text-cream/80 hover:text-terracotta transition-colors"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpHomeSection("personal-hobbies")}
                    className="text-cream/80 hover:text-terracotta transition-colors"
                  >
                    Beyond the Screen
                  </button>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-cream/80 hover:text-terracotta transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cream/45">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2.5 font-sans text-sm font-semibold">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-cream/80 hover:text-terracotta transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Clean Bottom Colophon — Strictly © 2027, Zero Location */}
        <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50">
          <span>© 2027 {profile.name}</span>
          <span>Designing Sense From Curious Chaos</span>
        </div>
      </div>
    </footer>
  );
}
