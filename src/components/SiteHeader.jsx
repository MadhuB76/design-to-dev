import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Mail, X } from "lucide-react";
import { profile } from "../data/archiveData";

/**
 * Asymmetrical 3-bar menu glyph preserved from `jam_menu.svg`,
 * using `currentColor` so it adapts cleanly to cream and dark surfaces.
 */
function MenuGlyph({ className = "size-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 7H11C11.2652 7 11.5196 7.10536 11.7071 7.29289C11.8946 7.48043 12 7.73478 12 8C12 8.26522 11.8946 8.51957 11.7071 8.70711C11.5196 8.89464 11.2652 9 11 9H6C5.73478 9 5.48043 8.89464 5.29289 8.70711C5.10536 8.51957 5 8.26522 5 8C5 7.73478 5.10536 7.48043 5.29289 7.29289C5.48043 7.10536 5.73478 7 6 7ZM13 15H18C18.2652 15 18.5196 15.1054 18.7071 15.2929C18.8946 15.4804 19 15.7348 19 16C19 16.2652 18.8946 16.5196 18.7071 16.7071C18.5196 16.8946 18.2652 17 18 17H13C12.7348 17 12.4804 16.8946 12.2929 16.7071C12.1054 16.5196 12 16.2652 12 16C12 15.7348 12.1054 15.4804 12.2929 15.2929C12.4804 15.1054 12.7348 15 13 15ZM6 11H18C18.2652 11 18.5196 11.1054 18.7071 11.2929C18.8946 11.4804 19 11.7348 19 12C19 12.2652 18.8946 12.5196 18.7071 12.7071C18.5196 12.8946 18.2652 13 18 13H6C5.73478 13 5.48043 12.8946 5.29289 12.7071C5.10536 12.5196 5 12.2652 5 12C5 11.7348 5.10536 11.4804 5.29289 11.2929C5.48043 11.1054 5.73478 11 6 11Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Overlay sections ONLY — Selected Work routes directly to the dedicated /projects showcase!
const SECTION_LINKS = [
  { num: "01", label: "Home", type: "home" },
  { num: "02", label: "The Journey So Far", type: "hash", hash: "timeline" },
  { num: "03", label: "Selected Work", type: "route", to: "/projects" },
  { num: "04", label: "Beyond the Screen", type: "hash", hash: "personal-hobbies" },
  { num: "05", label: "Connect", type: "route", to: "/contact" },
];

/**
 * Non-Static Top Navbar + Floating Projects & Scroll-Progress Menu + Clean Sections-Only Overlay
 */
export default function SiteHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isHome = location.pathname === "/";
  const isProjectsHub =
    location.pathname === "/projects" || location.pathname === "/work";
  const isDarkRoute =
    location.pathname === "/projects" ||
    location.pathname === "/work" ||
    location.pathname === "/projects/xlr8" ||
    location.pathname === "/work/xlr8";

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setScrolled(y > 60);
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleNavItem = (item) => {
    setOpen(false);
    if (item.type === "home") {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate("/");
      }
      return;
    }

    if (item.type === "route") {
      navigate(item.to);
      return;
    }

    if (item.type === "hash") {
      if (isHome) {
        window.setTimeout(() => {
          document
            .getElementById(item.hash)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      } else {
        navigate("/");
        window.setTimeout(() => {
          document
            .getElementById(item.hash)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 380);
      }
    }
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = (1 - scrollProgress / 100) * circumference;

  return (
    <>
      {/* Non-sticky top bar — scrolls naturally with the page */}
      <header
        className={`relative z-30 w-full ${
          isDarkRoute
            ? "bg-[#11100E] text-cream border-b border-cream/10"
            : "reel-cream-paper text-espresso"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
          {/* Left: "Madhu" */}
          <Link
            to="/"
            onClick={() => isHome && window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-sketch text-2xl sm:text-3xl font-bold tracking-wide focus:outline-none hover:text-terracotta transition-colors"
          >
            Madhu
          </Link>

          {/* Right: Direct Projects Button + Circular Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/projects"
              data-cursor="PROJECTS"
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.14em] transition-all hover:scale-[1.03] ${
                isProjectsHub
                  ? "border-terracotta bg-terracotta text-white hover:bg-cream hover:text-espresso hover:border-cream"
                  : "border-espresso/20 bg-espresso text-cream shadow-sm hover:border-terracotta hover:bg-terracotta hover:text-white"
              }`}
            >
              <span>Projects</span>
              <ArrowUpRight className="size-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              data-cursor="MENU"
              className={`group inline-flex size-11 items-center justify-center rounded-full border transition-all hover:scale-105 ${
                isDarkRoute
                  ? "border-cream/25 bg-[#1B1916] text-cream hover:border-terracotta hover:bg-terracotta hover:text-white"
                  : "border-espresso/20 bg-cream-card text-espresso shadow-sm hover:border-terracotta hover:bg-terracotta hover:text-white"
              }`}
            >
              <MenuGlyph className="size-6 transition-transform duration-200 group-hover:scale-105" />
            </button>
          </div>
        </div>
      </header>

      {/* Floating Scroll Controls: Always-1-Click Projects Pill + Scroll-Progress Menu Button */}
      <AnimatePresence>
        {scrolled && !open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-5 right-5 sm:top-6 sm:right-8 z-50 flex items-center gap-2.5"
          >
            {!isProjectsHub && (
              <Link
                to="/projects"
                data-cursor="PROJECTS"
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-cream-card/95 px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-espresso shadow-clipping backdrop-blur-sm transition-all hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <span>Projects</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            )}

            <div className="relative flex size-12 items-center justify-center rounded-full bg-cream-card text-espresso shadow-clipping">
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open navigation menu"
                data-cursor="MENU"
                className="relative z-10 flex size-full items-center justify-center rounded-full hover:text-terracotta transition-colors focus:outline-none"
              >
                <MenuGlyph className="size-6" />
              </button>

              <svg
                className="pointer-events-none absolute inset-0 size-full"
                viewBox="0 0 44 44"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  stroke="rgba(21, 19, 17, 0.14)"
                  strokeWidth="2.5"
                  fill="none"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  stroke="#E65027"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  transform="rotate(-90 22 22)"
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={dashOffset}
                  className="transition-[stroke-dashoffset] duration-150 ease-linear"
                />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Split Editorial Overlay Menu (Sections ONLY on left; Call/Contact/Socials on right) */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="site-overlay-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              data-cursor="CLOSE"
              className="fixed top-5 right-5 sm:top-6 sm:right-8 z-[110] inline-flex size-12 items-center justify-center rounded-full border border-cream/30 bg-espresso/90 text-cream shadow-lg hover:border-terracotta hover:bg-terracotta hover:text-white transition-colors"
            >
              <X className="size-5" />
            </button>

            {/* LEFT PANEL (Terracotta Zine Paper): Clean Sections Only */}
            <div className="reel-terracotta-paper flex w-full md:w-7/12 md:h-full md:overflow-y-auto flex-col justify-between px-7 py-12 sm:px-12 lg:px-16 lg:py-14 text-cream">
              <div>
                <span className="font-sketch text-2xl sm:text-3xl font-bold tracking-wide text-cream">
                  Madhu
                </span>
              </div>

              <div className="my-10">
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-cream/70 mb-6">
                  Sections
                </p>
                <ul className="space-y-4 sm:space-y-5">
                  {SECTION_LINKS.map((sec) => (
                    <li key={sec.label}>
                      <button
                        type="button"
                        onClick={() => handleNavItem(sec)}
                        className="group flex items-baseline gap-4 text-left focus:outline-none"
                      >
                        <span className="font-sans text-xs sm:text-sm font-bold text-cream/65">
                          {sec.num}
                        </span>
                        <span className="font-sketch text-3xl sm:text-5xl font-bold tracking-wide text-cream group-hover:translate-x-2 transition-transform inline-flex items-center gap-3">
                          <span>{sec.label}</span>
                          {sec.type === "route" && (
                            <ArrowUpRight className="size-6 sm:size-7 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="font-sans text-xs font-medium text-cream/75">
                {profile.mantra}
              </p>
            </div>

            {/* RIGHT PANEL (Deep Espresso): Contact, Schedule a Call & Socials */}
            <div className="madhu-dark-canvas flex w-full md:w-5/12 md:h-full md:overflow-y-auto flex-col justify-between px-7 py-12 sm:px-10 lg:px-14 lg:py-14 text-cream">
              <div className="hidden md:block">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta">
                  Let&apos;s Build Something Good
                </span>
              </div>

              <div className="my-8 space-y-6">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-cream/55">
                  Thinkin&apos; Things?
                </p>

                <h2 className="font-sketch text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] text-cream max-w-[16ch]">
                  In it for doodles, quirky ideas, and real product chats.
                </h2>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                  <a
                    href={profile.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    data-cursor="BOOK CALL"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-terracotta px-6 py-3.5 font-sans text-sm font-bold text-white shadow-lg hover:bg-terracotta-deep transition-colors"
                  >
                    <Calendar className="size-4" />
                    <span>Schedule a Call</span>
                    <ArrowUpRight className="size-4" />
                  </a>

                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    data-cursor="CONTACT"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/25 px-6 py-3.5 font-sans text-sm font-bold text-cream hover:border-cream hover:bg-cream hover:text-espresso transition-colors"
                  >
                    <Mail className="size-4" />
                    <span>Open Contact Page</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-cream/15 pt-5">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cream/45 mb-3">
                  Elsewhere
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-xs font-bold uppercase tracking-widest text-cream/80 hover:text-terracotta transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
