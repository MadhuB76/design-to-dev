import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shuffle, Menu, X, ArrowUpRight } from "lucide-react";

export default function SiteHeader({ onShuffle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const isHome = location.pathname === "/";
  const isDesignerRoute =
    location.pathname.startsWith("/work") ||
    location.pathname.startsWith("/projects");

  useEffect(() => {
    if (isHome) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports?.("container-type", "scroll-state")
    ) {
      return;
    }
    let lastY = window.scrollY;
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      setHidden(y > lastY && y > 72);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleShuffleClick = () => {
    if (onShuffle) onShuffle();
    else navigate("/");
  };

  // Subtle bottom-right floating navigation pill on Homepage `/`
  if (isHome) {
    return (
      <nav
        aria-label="Quick section jump"
        className="fixed bottom-4 right-4 z-40"
      >
        <div className="flex items-center gap-1 rounded-full border border-espresso/15 bg-cream-card/95 backdrop-blur-md px-2.5 py-1.5 text-espresso shadow-lg">
          <a
            href="#timeline"
            className="whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] sm:text-xs font-medium hover:bg-espresso hover:text-cream transition-colors"
          >
            Journey
          </a>
          <a
            href="#selected-work"
            className="whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] sm:text-xs font-medium hover:bg-espresso hover:text-cream transition-colors"
          >
            Work
          </a>
          <a
            href="#personal-hobbies"
            className="whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] sm:text-xs font-medium hover:bg-espresso hover:text-cream transition-colors"
          >
            Human
          </a>
          <a
            href="#connect"
            className="whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 font-mono text-[10px] sm:text-xs font-bold text-white hover:bg-espresso transition-colors"
          >
            <span>Say hi</span>
            <ArrowUpRight className="size-3 shrink-0" />
          </a>
        </div>
      </nav>
    );
  }

  return (
    <header
      className={`site-topbar border-b backdrop-blur-md ${
        hidden ? "is-hidden" : ""
      } ${
        isDesignerRoute
          ? "border-cream/10 bg-[#11100E]/90 text-cream"
          : "border-espresso/10 bg-cream/90 text-espresso"
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span
            className={`flex size-7 items-center justify-center rounded-md font-mono text-sm font-extrabold leading-none transition-transform group-hover:-rotate-6 ${
              isDesignerRoute ? "bg-terracotta text-white" : "bg-espresso text-cream"
            }`}
          >
            M
          </span>
          <span className="font-hand text-2xl tracking-wide">
            Madhu Bavireddy
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2"
        >
          <Link
            to="/"
            className="doodle-pill px-3.5 py-1 font-mono text-xs font-semibold opacity-80 hover:opacity-100"
          >
            ← Home
          </Link>
          <Link
            to="/work"
            className={`doodle-pill px-3.5 py-1 font-mono text-xs font-semibold ${
              isDesignerRoute ? "bg-terracotta text-white border-terracotta" : ""
            }`}
          >
            All Work (05)
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShuffleClick}
            className="hidden sm:inline-flex items-center gap-1.5 doodle-pill px-3 py-1 text-xs font-mono font-semibold hover:border-terracotta"
          >
            <Shuffle className="size-3.5" />
            <span>Shuffle</span>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1 doodle-pill bg-terracotta border-terracotta px-3.5 py-1 text-xs font-mono font-bold text-white hover:bg-terracotta-deep"
          >
            <span>Say hi</span>
            <ArrowUpRight className="size-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="inline-flex md:hidden size-9 items-center justify-center rounded-full border border-current"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-current/15 px-4 py-4 space-y-2">
          <Link to="/" className="block py-2 font-mono text-sm font-semibold">
            ← Home
          </Link>
          <Link to="/work" className="block py-2 font-mono text-sm font-semibold">
            All Case Studies (05)
          </Link>
          <Link to="/contact" className="block py-2 font-mono text-sm font-semibold">
            Contact & Book a Call
          </Link>
        </nav>
      )}
    </header>
  );
}
