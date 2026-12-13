import React, { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { findProjectBySlug, projects } from "../data/projects";
import {
  HELPI_SCREENS,
  LEDGER_SCREENS,
  STM_ASSETS,
  XLR8_BOARDS,
} from "../data/madhuuxMedia";
import HumanFooterConnect from "../components/home/HumanFooterConnect";
import "../styles/caseStudies.css";

/* ============================================================================
 * 1. SUPERTUFF MENUS — EXACT THEME (.stm-study: #f4f0e8 / #252820 / #a62f2b)
 * ============================================================================ */
function LoopingFilm({ src, poster, label }) {
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches),
  );

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    el.pause();

    const tryPlay = () => {
      if (visible && !mq.matches && !userPausedRef.current) {
        el.play().catch(() => {});
      }
    };
    const onMqChange = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) el.pause();
      else tryPlay();
    };
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;
              if (visible) {
                setLoaded(true);
                tryPlay();
              } else {
                el.pause();
              }
            },
            { threshold: 0.15 },
          )
        : null;

    if (io) io.observe(el);
    else {
      visible = true;
      setLoaded(true);
      tryPlay();
    }
    mq.addEventListener("change", onMqChange);
    return () => {
      io?.disconnect();
      mq.removeEventListener("change", onMqChange);
      el.pause();
    };
  }, []);

  useEffect(() => {
    if (loaded && videoRef.current) {
      videoRef.current.load();
      if (!reducedMotion && !userPausedRef.current) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [loaded, reducedMotion]);

  return (
    <div className="looping-film">
      <video
        ref={videoRef}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {loaded && <source src={src} type="video/mp4" />}
        Your browser does not support video playback.
      </video>
      <button
        type="button"
        className="looping-film__toggle"
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        onClick={() => {
          const el = videoRef.current;
          if (!el) return;
          setLoaded(true);
          userPausedRef.current = !el.paused;
          if (el.paused) el.play().catch(() => {});
          else el.pause();
        }}
      >
        {playing ? "Pause film" : "Play film"}
      </button>
    </div>
  );
}

function StmImage({ name, alt, eager = false, className = "" }) {
  const asset = STM_ASSETS[name];
  return (
    <img
      className={className}
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function SuperTuffMenusStudy({ project }) {
  const rootRef = useRef(null);
  const [format, setFormat] = useState("menu-formats");

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const nodes = [...rootRef.current.querySelectorAll("[data-stm-reveal]")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("stm-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    nodes.forEach((el) => {
      el.classList.add("stm-awaiting");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={rootRef}
      className="stm-story"
      data-story-layout="commerce-visual-led"
    >
      <header className="stm-hero" data-story-block="commerce-visual-opening">
        <div className="stm-hero__image" data-cursor="image">
          <StmImage
            name="restaurant-menus"
            alt="Red Onion restaurant main and dessert menus printed by SuperTuffMenus"
            eager
          />
          <span>MADE FOR THE TABLE.</span>
        </div>

        <div className="stm-hero__copy">
          <div className="stm-kicker">
            <Link to="/projects">← SELECTED WORK</Link>
            <span>02 / SHOPIFY</span>
          </div>
          <h1 className="page-heading" tabIndex={-1}>
            SuperTuff
            <br />
            <em>Menus.</em>
          </h1>
          <p>{project.headline}</p>
          <dl>
            <div>
              <dt>DISCIPLINE</dt>
              <dd>UI/UX · E-commerce</dd>
            </div>
            <div>
              <dt>PLATFORM</dt>
              <dd>Shopify</dd>
            </div>
            <div>
              <dt>BUSINESS</dt>
              <dd>Hospitality printing</dd>
            </div>
            <div>
              <dt>FOCUS</dt>
              <dd>Product clarity</dd>
            </div>
          </dl>
          <a
            className="stm-live"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit the official website <ArrowUpRight className="work-arrow" />
          </a>
        </div>
      </header>

      <section
        className="stm-introduction"
        data-story-block="commerce-product-story"
        aria-labelledby="challenge-title"
      >
        <div data-stm-reveal="">
          <span className="stm-eyebrow">
            THE BRIEF / MAKE THE DIFFERENCE TANGIBLE
          </span>
          <h2 id="challenge-title">
            A menu is handled.
            <br />
            Spilled on.
            <br />
            <em>Used again tomorrow.</em>
          </h2>
        </div>
        <div className="stm-introduction__aside" data-stm-reveal="">
          <p>
            SuperTuffMenus makes durable, washable menus for hospitality. The
            storefront needs to make that difference visible before a customer
            ever holds one.
          </p>
          <p>{project.challenge}</p>
          <span>PRODUCT EDUCATION → BUYER CONFIDENCE</span>
        </div>
      </section>

      <section
        className="stm-showcase"
        data-story-block="commerce-device-showcase"
        aria-label="The storefront across devices"
      >
        <div className="stm-showcase__top">
          <span>THE DIGITAL STOREFRONT</span>
          <span>DESKTOP / MOBILE / CHECKOUT</span>
        </div>
        <figure data-stm-reveal="">
          <div className="stm-device-window" data-cursor="image">
            <img
              src={STM_ASSETS.storefrontCover.src}
              alt="Supertuffmenus project screens showing the desktop storefront, mobile product page, and checkout"
              width={STM_ASSETS.storefrontCover.width}
              height={STM_ASSETS.storefrontCover.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            Introduce the product. Show the detail. Keep the next step in reach.
          </figcaption>
        </figure>
      </section>

      <section
        className="stm-material"
        data-story-block="commerce-product-in-motion"
        aria-labelledby="stm-material-title"
      >
        <div className="stm-material__heading" data-stm-reveal="">
          <span className="stm-eyebrow">SHOW IT, THEN EXPLAIN IT.</span>
          <h2 id="stm-material-title">
            The product
            <br />
            <em>does the talking.</em>
          </h2>
          <p>
            A moving demonstration from the official website brings the physical
            product into the digital experience.
          </p>
        </div>
        <figure data-stm-reveal="">
          <LoopingFilm
            src={STM_ASSETS.demoVideo}
            poster={STM_ASSETS["restaurant-menus"].src}
            label="SuperTuffMenus official product demonstration"
          />
          <figcaption>Product film · SuperTuffMenus</figcaption>
        </figure>
      </section>

      <section
        className="stm-formats"
        data-story-block="commerce-format-exploration"
        aria-labelledby="stm-formats-title"
      >
        <div className="stm-formats__copy" data-stm-reveal="">
          <span className="stm-eyebrow">MAKE CHOICE VISUAL</span>
          <h2 id="stm-formats-title">
            Different tables.
            <br />
            <em>The right format.</em>
          </h2>
          <p>
            Relative size, orientation, and use belong in the product story. Let
            people see the options together.
          </p>
          <div
            className="stm-format-switch"
            role="group"
            aria-label="Choose menu format family"
          >
            <button
              type="button"
              aria-pressed={format === "menu-formats"}
              aria-controls="stm-format-image"
              onClick={() => setFormat("menu-formats")}
            >
              Metric formats
            </button>
            <button
              type="button"
              aria-pressed={format === "us-formats"}
              aria-controls="stm-format-image"
              onClick={() => setFormat("us-formats")}
            >
              US formats
            </button>
          </div>
        </div>
        <figure id="stm-format-image" data-stm-reveal="" data-cursor="image">
          <StmImage
            key={format}
            name={format}
            alt={
              format === "menu-formats"
                ? "Official metric menu-format illustration showing different sizes and orientations alongside cutlery"
                : "Official US menu-format illustration showing three menu sizes alongside cutlery"
            }
          />
          <figcaption aria-live="polite">
            {format === "menu-formats"
              ? "Metric menu collection"
              : "US menu collection"}{" "}
            · Official product illustrations
          </figcaption>
        </figure>
      </section>

      <section
        className="stm-interlude"
        data-story-block="commerce-benefits-first"
        aria-labelledby="stm-benefits-title"
      >
        <span className="stm-eyebrow">THE DESIGN PRINCIPLE</span>
        <h2 id="stm-benefits-title" data-stm-reveal="">
          Less manufacturing jargon.
          <br />
          <em>More “that’s what I need.”</em>
        </h2>
        <p>{project.decisions[0].text}</p>
      </section>

      <section
        className="stm-tabletop"
        data-story-block="commerce-tabletop-range"
        aria-labelledby="stm-tabletop-title"
      >
        <figure data-cursor="image" data-stm-reveal="">
          <StmImage
            name="round-coasters"
            alt="Four illustrated SuperTuffMenus round coasters shown beside cutlery for scale"
          />
          <figcaption>
            A consistent product language, down to the tabletop.
          </figcaption>
        </figure>
        <div data-stm-reveal="">
          <span className="stm-eyebrow">THE RANGE, IN CONTEXT</span>
          <h2 id="stm-tabletop-title">
            From the menu
            <br />
            <em>to the little things.</em>
          </h2>
          <p>
            Menus and coasters share a setting. Contextual imagery helps people
            understand the range without decoding a list of specifications.
          </p>
          <span className="stm-tabletop__note">
            REAL PRODUCTS. EVERYDAY USE.
          </span>
        </div>
      </section>

      <section
        className="stm-outcome"
        data-story-block="commerce-live-store"
        aria-labelledby="outcome-title"
      >
        <div data-stm-reveal="">
          <span className="stm-eyebrow">THE EXPERIENCE, CONNECTED</span>
          <h2 id="outcome-title">
            From understanding
            <br />
            <em>to ordering.</em>
          </h2>
          <p>{project.outcome}</p>
          <a
            className="stm-live"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore supertuffmenus.com <ArrowUpRight className="work-arrow" />
          </a>
        </div>
        <aside data-stm-reveal="">
          <span className="stm-eyebrow">MY CONTRIBUTION</span>
          <p>{project.contributionText}</p>
          <span className="stm-eyebrow">THE TAKEAWAY</span>
          <p>{project.reflection}</p>
        </aside>
      </section>
    </article>
  );
}

/* ============================================================================
 * 2. XLR8 (FLAGSHIP) — EXACT THEME (.xr-study: #191919 / #f2f0e9 / #d90000)
 * ============================================================================ */
const clampVal = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function buildXrRoute({ width, height, gutter, chapterTops, mobile = false }) {
  const endY = Math.max(54, height - 30);
  const g = Math.max(18, gutter);
  const lanes = mobile ? [6, 13] : [g * 0.25, g * 0.65];
  const xA = clampVal(lanes[0], 5, Math.max(5, width - 12));
  const xB = clampVal(lanes[1], xA, Math.max(xA, Math.min(g - 8, width - 8)));
  const pts = [{ x: xA, y: 54 }];
  let lane = 0;
  let lastY = 54;
  for (const top of chapterTops) {
    const y = clampVal(top + 26, 54, endY);
    if (y <= lastY + 32 || y >= endY - 20) continue;
    pts.push({ x: lane ? xB : xA, y });
    lane = 1 - lane;
    pts.push({ x: lane ? xB : xA, y });
    lastY = y;
  }
  pts.push({ x: lane ? xB : xA, y: endY });
  return {
    d: pts
      .map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`)
      .join(" "),
    start: 54,
    end: endY,
  };
}

function XrScrollRoute({ rootRef }) {
  const svgRef = useRef(null);
  const baseRef = useRef(null);
  const progRef = useRef(null);
  const maskPathRef = useRef(null);
  const dotRef = useRef(null);
  const clearRectRef = useRef(null);
  const uid = useId().replaceAll(":", "");

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    const base = baseRef.current;
    const prog = progRef.current;
    const mPath = maskPathRef.current;
    const dot = dotRef.current;
    const cRect = clearRectRef.current;
    if (!root || !svg || !base || !prog || !mPath || !dot || !cRect) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let dirty = true;
    let alive = true;
    let totalLen = 0;
    let route;

    const measure = () => {
      const r = root.getBoundingClientRect();
      const blocks = [...root.querySelectorAll("[data-story-block]")];
      const padL = parseFloat(getComputedStyle(blocks[1] || root).paddingLeft) || 24;
      route = buildXrRoute({
        width: r.width,
        height: r.height,
        gutter: padL,
        chapterTops: blocks
          .slice(1)
          .map((b) => b.getBoundingClientRect().top - r.top),
        mobile: r.width <= 600,
      });
      svg.style.width = `${padL}px`;
      svg.setAttribute("viewBox", `0 0 ${padL} ${r.height}`);
      for (const p of [base, prog, mPath]) p.setAttribute("d", route.d);
      totalLen = base.getTotalLength();
      const finish = root.querySelector(".xr-finish__identity");
      if (finish) {
        const fr = finish.getBoundingClientRect();
        cRect.setAttribute("x", "0");
        cRect.setAttribute("y", String(fr.top - r.top));
        cRect.setAttribute("width", String(padL));
        cRect.setAttribute("height", String(fr.height));
      }
      dirty = false;
      svg.classList.add("xr-scroll-route--ready");
    };

    const draw = () => {
      raf = 0;
      if (!alive) return;
      if (dirty) measure();
      const p = mq.matches
        ? 0
        : route.end <= route.start
          ? 0
          : clampVal(
              (window.innerHeight * 0.45 -
                root.getBoundingClientRect().top -
                route.start) /
                (route.end - route.start),
              0,
              1,
            );
      mPath.style.strokeDashoffset = mq.matches ? "0" : String(1 - p);
      const pt = base.getPointAtLength(totalLen * p);
      dot.setAttribute("cx", String(pt.x));
      dot.setAttribute("cy", String(pt.y));
    };

    const schedule = () => {
      if (!raf && alive) raf = requestAnimationFrame(draw);
    };
    const onResize = () => {
      dirty = true;
      schedule();
    };
    const ro = "ResizeObserver" in window ? new ResizeObserver(onResize) : null;
    ro?.observe(root);
    root.querySelectorAll("[data-story-block]").forEach((b) => ro?.observe(b));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    root.addEventListener("load", onResize, true);
    mq.addEventListener("change", schedule);
    document.fonts?.ready.then(() => alive && onResize());
    schedule();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      root.removeEventListener("load", onResize, true);
      mq.removeEventListener("change", schedule);
    };
  }, [rootRef]);

  return (
    <svg
      ref={svgRef}
      className="xr-scroll-route"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <defs>
        <mask
          id={`${uid}-clear`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <rect width="100%" height="100%" fill="white" />
          <rect ref={clearRectRef} fill="black" />
        </mask>
        <mask
          id={`${uid}-progress`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <path
            ref={maskPathRef}
            pathLength="1"
            fill="none"
            stroke="white"
            strokeWidth="8"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </mask>
      </defs>
      <g mask={`url(#${uid}-clear)`}>
        <path ref={baseRef} className="xr-scroll-route__base" />
        <path
          ref={progRef}
          className="xr-scroll-route__progress"
          mask={`url(#${uid}-progress)`}
        />
        <circle ref={dotRef} className="xr-scroll-route__dot" r="3.5" />
      </g>
    </svg>
  );
}

const XLR8_CAPTIONS = {
  1: ["Project overview", "The opening project information strip."],
  2: ["The xlr8 concept", "The motorsport identity and featured mobile experience."],
  3: ["The idea", "The original introduction to a home for motorsport fans."],
  4: ["The app identity", "Icon construction and motorsport context."],
  5: ["The design process", "The process stages in the original presentation."],
  6: ["Fan perspectives", "The persona exploration board."],
  7: ["Onboarding", "The opening screens and team selection."],
  8: ["User flow", "The navigation and flow map."],
  9: ["Authentication", "The account and sign-in screen exploration."],
  10: ["Customer journey", "The original customer-journey mapping board."],
  11: ["Early exploration", "Initial interface structure and visual exploration."],
  12: ["Preferences", "Personalization screens and motorsport imagery."],
  13: ["The home experience", "The main mobile experience, presented at scale."],
  14: ["Content discovery", "Categories, search, and content selection."],
  15: ["Artwork and branding", "Type, color, and automotive artwork."],
  16: ["Pitstop", "The automotive culture and community-oriented content experience."],
  17: ["Reader", "The editorial reading experience."],
  18: ["Design system", "Components and interface patterns from the original system."],
  19: ["App graphics", "The interface presented in a dimensional graphic composition."],
  20: ["Profile", "Account, profile, and supporting mobile screens."],
  21: ["Identity in the world", "The original brand showcase."],
  22: ["Closing board", "The original closing presentation board."],
};

function XrBoard({ number, eager = false, className = "", caption = true }) {
  const board = XLR8_BOARDS[number];
  const [title, desc] = XLR8_CAPTIONS[number];
  const framed = ![1, 2, 3, 21].includes(number);
  return (
    <figure
      className={`xr-visual ${framed ? "xr-visual--framed" : ""} ${className}`}
      data-visual={number}
      data-xr-reveal=""
    >
      <div className={framed ? "xr-artboard" : undefined} data-cursor="image">
        <img
          className="xlr8-artwork"
          src={board.src}
          alt={`${title} — ${desc}`}
          width={board.width}
          height={board.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      {caption && (
        <figcaption>
          <span>
            {String(number).padStart(2, "0")} / {title}
          </span>
          <span>{desc}</span>
        </figcaption>
      )}
    </figure>
  );
}

function Xlr8Study({ project }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("xr-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 },
    );
    rootRef.current.querySelectorAll("[data-xr-reveal]").forEach((el) => {
      el.classList.add("xr-awaiting");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={rootRef}
      className="xr-story"
      data-story-layout="motorsport-visual-journey"
    >
      <XrScrollRoute rootRef={rootRef} />

      <header className="xr-hero" data-story-block="xr-opening">
        <div className="xr-hero__top">
          <Link to="/projects">← SELECTED WORK</Link>
          <span>01 / FLAGSHIP MOTORSPORT MOBILE CONCEPT</span>
        </div>
        <div className="xr-hero__main">
          <div className="xr-hero__copy">
            <span className="xr-eyebrow">F1 / MOTOGP / THE CULTURE BETWEEN</span>
            <h1 className="page-heading" tabIndex={-1}>
              xlr8
            </h1>
            <p>{project.headline}</p>
            <dl>
              <div>
                <dt>DISCIPLINE</dt>
                <dd>UI/UX · Visual identity</dd>
              </div>
              <div>
                <dt>FORMAT</dt>
                <dd>Mobile product concept</dd>
              </div>
            </dl>
            <span className="xr-concept">Flagship · Independent concept</span>
          </div>
          <XrBoard number={2} eager caption={false} />
        </div>
        <XrBoard number={1} className="xr-project-strip" caption={false} />
      </header>

      <section
        className="xr-premise"
        data-story-block="xr-premise"
        aria-labelledby="challenge-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">THE STARTING GRID</span>
          <h2 id="challenge-title">
            The race is only
            <br />
            <em>the beginning.</em>
          </h2>
          <p>{project.challenge}</p>
        </div>
        <XrBoard number={3} />
        <XrBoard number={4} className="xr-identity-origin" />
      </section>

      <section
        className="xr-mapping"
        data-story-block="xr-fan-and-flow"
        aria-labelledby="xr-mapping-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">BEFORE THE INTERFACE</span>
          <h2 id="xr-mapping-title">
            Follow the fan.
            <br />
            <em>Map the experience.</em>
          </h2>
          <p>
            Different interests, different routes into the sport. These boards
            document the concept’s process, personas, customer journey, and
            proposed flow.
          </p>
        </div>
        <XrBoard number={5} />
        <XrBoard number={6} />
        <div className="xr-mapping__pair">
          <XrBoard number={10} />
          <XrBoard number={8} />
        </div>
      </section>

      <section
        className="xr-early"
        data-story-block="xr-early-exploration"
        aria-labelledby="xr-early-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">FINDING THE SHAPE</span>
          <h2 id="xr-early-title">
            An idea,
            <br />
            <em>taking its first form.</em>
          </h2>
        </div>
        <XrBoard number={11} />
      </section>

      <section
        className="xr-entry"
        data-story-block="xr-onboarding-and-identity"
        aria-labelledby="xr-entry-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">THE FIRST LAP</span>
          <h2 id="xr-entry-title">
            Make it
            <br />
            <em>your kind of motorsport.</em>
          </h2>
          <p>
            Onboarding, preference selection, and account screens establish the
            entry into the experience.
          </p>
        </div>
        <div className="xr-entry__pair">
          <XrBoard number={7} />
          <XrBoard number={12} />
        </div>
        <XrBoard number={9} className="xr-entry__authentication" />
      </section>

      <section
        className="xr-home"
        data-story-block="xr-home-and-discovery"
        aria-labelledby="xr-home-title"
      >
        <div className="xr-home__feature">
          <XrBoard number={13} />
          <div className="xr-section-intro">
            <span className="xr-eyebrow">A HOME FOR THE OBSESSION</span>
            <h2 id="xr-home-title">
              One screen.
              <br />
              <em>Into the whole world.</em>
            </h2>
            <p>
              Bring the next thing to watch, follow, or explore into reach. Give
              the content room to lead.
            </p>
          </div>
        </div>
        <XrBoard number={14} className="xr-home__discovery" />
      </section>

      <section
        className="xr-worlds"
        data-story-block="xr-pitstop-and-reader"
        aria-labelledby="xr-worlds-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">BEYOND THE RACE</span>
          <h2 id="xr-worlds-title">
            Stay for the stories.
            <br />
            <em>Come back for the culture.</em>
          </h2>
        </div>
        <div className="xr-worlds__pair">
          <XrBoard number={16} />
          <XrBoard number={17} />
        </div>
      </section>

      <section
        className="xr-system"
        data-story-block="xr-brand-and-system"
        aria-labelledby="xr-system-title"
      >
        <div className="xr-section-intro">
          <span className="xr-eyebrow">THE PARTS BEHIND THE PACE</span>
          <h2 id="xr-system-title">
            A visual language.
            <br />
            <em>A system underneath.</em>
          </h2>
          <p>
            Automotive artwork gives the identity its energy. Shared type,
            color, and components connect the experiences.
          </p>
        </div>
        <XrBoard number={15} />
        <XrBoard number={18} />
      </section>

      <section
        className="xr-personal"
        data-story-block="xr-profile-and-graphics"
        aria-labelledby="xr-personal-title"
      >
        <div className="xr-personal__feature">
          <div className="xr-section-intro">
            <span className="xr-eyebrow">YOUR CORNER OF THE PADDOCK</span>
            <h2 id="xr-personal-title">
              Part of the world.
              <br />
              <em>A space of your own.</em>
            </h2>
          </div>
          <XrBoard number={20} />
        </div>
        <XrBoard number={19} className="xr-personal__graphics" />
      </section>

      <section
        className="xr-finish"
        data-story-block="xr-final-showcase"
        aria-labelledby="outcome-title"
      >
        <XrBoard number={21} className="xr-finish__identity" />
        <div className="xr-finish__copy">
          <div>
            <span className="xr-eyebrow">THE CONCEPT, TOGETHER</span>
            <h2 id="outcome-title">
              Built around
              <br />
              <em>the love of the sport.</em>
            </h2>
            <p>{project.outcome}</p>
          </div>
          <aside>
            <span className="xr-eyebrow">DESIGN SCOPE</span>
            <p>{project.contributionText}</p>
            <span className="xr-eyebrow">STATUS / CONCEPT</span>
            <p>{project.constraint}</p>
          </aside>
        </div>
        <XrBoard number={22} className="xr-finish__board" />
      </section>
    </article>
  );
}

/* ============================================================================
 * 3. HELPI — EXACT THEME (.hp-study: #f5f2ed / #21182b / #541483) + 41 SCREENS
 * ============================================================================ */
const HelpiViewerCtx = createContext(null);

function HpScreen({ name, label, desktop = false, eager = false }) {
  const openViewer = useContext(HelpiViewerCtx);
  const screen = HELPI_SCREENS[name];
  return (
    <figure className={`hp-screen${desktop ? " hp-desktop" : ""}`}>
      <button
        type="button"
        data-cursor="image"
        aria-label={`Enlarge ${label}`}
        aria-haspopup="dialog"
        onClick={() => openViewer({ name, label })}
      >
        <img
          className="helpi-artwork"
          src={screen.src}
          width={screen.width}
          height={screen.height}
          alt={`HELPI ${label} — original design export`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </button>
      <figcaption>
        {label}
        <span aria-hidden="true">↗</span>
      </figcaption>
    </figure>
  );
}

function HelpiStudy({ project }) {
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const [activeScreen, setActiveScreen] = useState(null);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add("hp-revealed");
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.06 },
    );
    rootRef.current.querySelectorAll("[data-hp-reveal]").forEach((el) => {
      el.classList.add("hp-awaiting");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!activeScreen || !dialogRef.current) return;
    const dlg = dialogRef.current;
    const prev = document.body.style.overflow;
    if (!dlg.open) dlg.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dlg.open) dlg.close();
      document.body.style.overflow = prev;
    };
  }, [activeScreen]);

  return (
    <HelpiViewerCtx.Provider value={setActiveScreen}>
      <article
        className="hp-story"
        ref={rootRef}
        data-story-layout="service-owned-workflows"
      >
        <header className="hp-hero" data-story-block="helpi-client-first">
          <div className="hp-topline">
            <Link to="/projects">← SELECTED WORK</Link>
            <span>03 / PRODUCT DESIGN</span>
          </div>
          <div className="hp-hero__title">
            <h1 className="page-heading" tabIndex={-1}>
              HELPI
            </h1>
            <p>{project.headline}</p>
          </div>
          <div className="hp-hero__stage">
            <HpScreen name="client-home" label="A place to begin" eager />
            <HpScreen name="ride-track" label="A journey in progress" eager />
            <HpScreen name="services" label="Help around the home" eager />
          </div>
          <div className="hp-caption">
            <span>CLIENT APPLICATION / DESIGN &amp; PROTOTYPING</span>
            <span>Original screens · Select a screen for a closer look</span>
          </div>
        </header>

        <section
          className="hp-context"
          data-story-block="helpi-existing-product"
          aria-labelledby="challenge-title"
        >
          <div data-hp-reveal="">
            <span className="hp-label">THE CONTEXT / AN EXISTING SERVICE</span>
            <h2 id="challenge-title">
              Joining the story.
              <br />
              <em>Shaping my part.</em>
            </h2>
            <p>{project.intro}</p>
            <p className="hp-context-note">{project.challenge}</p>
          </div>
          <aside className="hp-scope" data-hp-reveal="">
            <span className="hp-label">WHAT I OWNED</span>
            <p>{project.contributionText}</p>
            {project.priorities.map((pr) => (
              <article key={pr.title}>
                <h3>{pr.title}</h3>
                <p>{pr.text}</p>
              </article>
            ))}
          </aside>
        </section>

        <section
          className="hp-discovery"
          data-story-block="helpi-service-discovery"
          aria-labelledby="hp-discovery-title"
        >
          <div className="hp-discovery__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">01 / CLIENT APPLICATION</span>
              <h2 id="hp-discovery-title">
                Different needs.
                <br />
                <em>One starting point.</em>
              </h2>
            </div>
            <p>
              The Client app brings rides, courier deliveries, and home services
              into one place. Each has its own journey after discovery: choosing
              a destination, describing a delivery, or booking a service.
            </p>
          </div>
          <div className="hp-screen-row" data-hp-reveal="">
            <HpScreen name="client-home" label="Home / service discovery" />
            <HpScreen name="rides" label="Choose a ride" />
            <HpScreen name="courier" label="Send or receive an item" />
            <HpScreen name="services" label="Explore home services" />
          </div>
        </section>

        <section
          className="hp-chapter hp-ride"
          data-story-block="helpi-ride-journey"
          aria-labelledby="hp-ride-title"
        >
          <div className="hp-chapter__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">CLIENT / RIDES</span>
              <h2 id="hp-ride-title">
                From a destination
                <br />
                <em>to a moving journey.</em>
              </h2>
            </div>
            <p>
              Location selection and ride details lead into a request, followed
              by tracking. The screen sequence shows how the focus shifts from
              making a choice to understanding the ride’s progress.
            </p>
          </div>
          <div className="hp-screen-row" data-hp-reveal="">
            <HpScreen name="ride-location" label="01 / Choose the location" />
            <HpScreen name="ride-details" label="02 / Check ride details" />
            <HpScreen name="ride-request" label="03 / Request a ride" />
            <HpScreen name="ride-track" label="04 / Track the ride" />
          </div>
        </section>

        <section
          className="hp-chapter hp-courier"
          data-story-block="helpi-delivery-journey"
          aria-labelledby="hp-courier-title"
        >
          <div className="hp-courier__layout">
            <div className="hp-courier__copy" data-hp-reveal="">
              <span className="hp-label">CLIENT / COURIER</span>
              <h2 id="hp-courier-title">
                A different kind
                <br />
                <em>of arrival.</em>
              </h2>
              <p>
                Deliveries need their own context. The overview brings delivery
                details together before the request, while the tracking view
                keeps the package’s journey in focus.
              </p>
              <span className="hp-label">OVERVIEW → REQUEST → TRACKING</span>
            </div>
            <div className="hp-screen-row" data-hp-reveal="">
              <HpScreen name="delivery-details" label="Delivery overview" />
              <HpScreen name="delivery-request" label="Delivery requested" />
              <HpScreen name="delivery-track" label="Track the package" />
              <HpScreen name="courier" label="Courier entry point" />
            </div>
          </div>
        </section>

        <section
          className="hp-chapter hp-booking"
          data-story-block="helpi-booking-payment"
          aria-labelledby="hp-booking-title"
        >
          <div className="hp-chapter__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">CLIENT / HOME &amp; PERSONAL SERVICES</span>
              <h2 id="hp-booking-title">
                The details
                <br />
                <em>before the booking.</em>
              </h2>
            </div>
            <p>
              Service selection, address and time, the payment summary, and
              payment options sit along one booking journey. The exports keep
              these decisions visible as separate steps.
            </p>
          </div>
          <div className="hp-screen-row" data-hp-reveal="">
            <HpScreen name="service-list" label="Choose a service" />
            <HpScreen name="cart" label="Review the cart" />
            <HpScreen name="address" label="Confirm address & time" />
            <HpScreen name="checkout" label="Review the total" />
            <HpScreen name="payment" label="Choose how to pay" />
          </div>
          <div className="hp-note" data-hp-reveal="">
            {project.decisions.map((dec) => (
              <div key={dec.title}>
                <h3>{dec.title}</h3>
                <p>{dec.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="hp-chapter hp-changes"
          data-story-block="helpi-booking-changes"
          aria-labelledby="hp-changes-title"
        >
          <div className="hp-chapter__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">CLIENT / AFTER THE REQUEST</span>
              <h2 id="hp-changes-title">
                Plans change.
                <br />
                <em>The flow continues.</em>
              </h2>
            </div>
            <p>
              The design also covers what happens after booking: reviewing an
              upcoming service, cancelling, choosing another time, and receiving
              confirmation of the change.
            </p>
          </div>
          <div className="hp-screen-row" data-hp-reveal="">
            <HpScreen name="upcoming" label="Review an upcoming booking" />
            <HpScreen name="cancel" label="Cancel a booking" />
            <HpScreen name="reschedule" label="Choose another time" />
            <HpScreen name="rescheduled" label="Confirm the new plan" />
          </div>
        </section>

        <section
          className="hp-chapter hp-helper"
          data-story-block="helpi-helper-multi-job"
          aria-labelledby="hp-helper-title"
        >
          <div className="hp-chapter__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">02 / HELPER MULTI-JOB WORKFLOW</span>
              <h2 id="hp-helper-title">
                On the move.
                <br />
                <em>Within a bigger workflow.</em>
              </h2>
            </div>
            <div>
              <p>
                My Helper contribution focused on the multi-job workflow. These
                map and job-in-progress screens place that work within the
                existing application, alongside job acceptance and verification.
              </p>
              <p className="hp-context-note">
                The surrounding Helper interface provides context. I did not
                design the entire Helper application. These static exports show
                interface states; they do not demonstrate the prototype’s full
                multi-job behaviour.
              </p>
            </div>
          </div>
          <div className="hp-screen-row" data-hp-reveal="">
            <HpScreen name="helper-accepted" label="Context / job accepted" />
            <HpScreen name="helper-otp" label="Context / verification" />
            <HpScreen
              name="helper-job-one"
              label="Multi-job work / navigation state"
            />
            <HpScreen
              name="helper-job-two"
              label="Multi-job work / in-progress state"
            />
          </div>
        </section>

        <section
          className="hp-chapter hp-operations"
          data-story-block="helpi-admin-payments"
          aria-labelledby="hp-admin-title"
        >
          <div className="hp-chapter__intro" data-hp-reveal="">
            <div>
              <span className="hp-label">03 / ADMIN PAYMENT FLOW</span>
              <h2 id="hp-admin-title">
                A payment has
                <br />
                <em>more than one state.</em>
              </h2>
            </div>
            <p>
              My Admin work focused on payments. The portal separates pending,
              processing, completed, disputed, and cancelled payments. The
              pending view includes approval; the disputed view exposes cancel
              and resolve actions.
            </p>
          </div>
          <div data-hp-reveal="">
            <HpScreen
              name="admin-pending"
              label="Pending / review and approve"
              desktop
            />
          </div>
          <div className="hp-operations__pair" data-hp-reveal="">
            <HpScreen
              name="admin-processing"
              label="Processing / payment queue"
              desktop
            />
            <HpScreen
              name="admin-disputed"
              label="Disputed / cancel or resolve"
              desktop
            />
          </div>
          <p className="hp-context-note">
            Ownership here is limited to the payment-related flow. The portal’s
            other navigation areas belong to the wider existing product.
          </p>
        </section>

        <section
          className="hp-chapter hp-payment-methods"
          data-story-block="helpi-payment-methods"
          aria-labelledby="hp-methods-title"
        >
          <span className="hp-label">ADMIN / THE SUPPORTING CONTROLS</span>
          <h2 id="hp-methods-title" data-hp-reveal="">
            Behind the payment.
            <br />
            <em>The method.</em>
          </h2>
          <p>
            Payment-method management includes a list, an add form, and an edit
            form. These supplied designs show the supporting controls in the
            payment area.
          </p>
          <div className="hp-methods-grid" data-hp-reveal="">
            <HpScreen
              name="admin-methods"
              label="Payment methods / list"
              desktop
            />
            <HpScreen
              name="admin-method-add"
              label="Payment methods / add"
              desktop
            />
            <HpScreen
              name="admin-method-edit"
              label="Payment methods / edit"
              desktop
            />
          </div>
        </section>

        <section
          className="hp-outcome"
          data-story-block="helpi-beta-outcome"
          aria-labelledby="outcome-title"
        >
          <div data-hp-reveal="">
            <span className="hp-label">THE OUTCOME / AFTER BETA</span>
            <h2 id="outcome-title">
              The design.
              <br />
              The delivery.
              <br />
              <em>The reality.</em>
            </h2>
          </div>
          <div className="hp-outcome__notes" data-hp-reveal="">
            <span className="hp-status">{project.status}</span>
            <p>{project.outcome}</p>
            <p>{project.constraint}</p>
          </div>
        </section>

        <section
          className="hp-learning"
          data-story-block="helpi-learning"
          aria-labelledby="hp-learning-title"
        >
          <span className="hp-label">LOOKING BACK / WHAT I TAKE FORWARD</span>
          <h2 id="hp-learning-title" data-hp-reveal="">
            Designing the flow.
            <br />
            <em>Understanding the build.</em>
          </h2>
          <p>{project.reflection}</p>
          <div className="hp-lessons" data-hp-reveal="">
            <article>
              <span className="hp-label">01 / FEASIBILITY</span>
              <h3>Bring engineering into the decisions earlier.</h3>
              <p>
                Review critical interactions against the actual implementation
                before treating the prototype as a delivery plan.
              </p>
            </article>
            <article>
              <span className="hp-label">02 / VALIDATION</span>
              <h3>Test the built experience as well as the prototype.</h3>
              <p>
                Positive design feedback and a working production experience
                answer different questions. Both need attention.
              </p>
            </article>
            <article>
              <span className="hp-label">03 / CONTINUITY</span>
              <h3>Consider the changes that come next.</h3>
              <p>
                Evaluate how a flow can evolve and be maintained, especially
                when joining an existing product.
              </p>
            </article>
          </div>
        </section>

        <details
          className="hp-detail-library"
          data-story-block="helpi-supporting-exports"
        >
          <summary>A closer look / supporting screens</summary>
          <p>
            Additional Client screens, payment states, and selected Helper
            context from the supplied exports. Sample text and image
            placeholders remain as designed.
          </p>
          <div className="hp-screen-row">
            <HpScreen name="signup" label="Client / sign up" />
            <HpScreen name="location" label="Client / location fetched" />
            <HpScreen name="booking" label="Client / booking scheduled" />
            <HpScreen name="profile" label="Client / profile" />
            <HpScreen name="wallet" label="Client / payment methods" />
          </div>
          <details>
            <summary>Admin payment states</summary>
            <div className="hp-screen-row">
              <HpScreen
                name="admin-completed"
                label="Completed payments"
                desktop
              />
              <HpScreen
                name="admin-cancelled"
                label="Cancelled payments"
                desktop
              />
            </div>
          </details>
          <details>
            <summary>Helper application / surrounding context</summary>
            <p>
              Supporting context from the existing Helper app, outside the
              stated multi-job design ownership.
            </p>
            <div className="hp-screen-row">
              <HpScreen name="helper-home" label="Helper / online state" />
              <HpScreen name="helper-services" label="Helper / opted services" />
              <HpScreen name="helper-popup" label="Helper / daily summary" />
              <HpScreen
                name="helper-popup-four"
                label="Helper / document confirmation"
              />
            </div>
          </details>
        </details>
      </article>

      <dialog
        ref={dialogRef}
        className="hp-viewer"
        aria-labelledby="hp-viewer-title"
        onCancel={(e) => {
          e.preventDefault();
          setActiveScreen(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveScreen(null);
        }}
      >
        <div className="hp-viewer__top">
          <h2 id="hp-viewer-title">
            {activeScreen?.label || "HELPI screen detail"}
          </h2>
          <button type="button" onClick={() => setActiveScreen(null)}>
            Close ×
          </button>
        </div>
        {activeScreen && (
          <img
            src={HELPI_SCREENS[activeScreen.name].src}
            width={HELPI_SCREENS[activeScreen.name].width}
            height={HELPI_SCREENS[activeScreen.name].height}
            alt={`Enlarged HELPI ${activeScreen.label}`}
          />
        )}
        <p className="hp-viewer__hint">
          Original design export · Scroll to inspect the screen · Escape to close
        </p>
      </dialog>
    </HelpiViewerCtx.Provider>
  );
}

/* ============================================================================
 * 4. LEDGER — EXACT THEME (.ld-study: #f4f3ee / #1b2a3b / #2055cf) + 36 SCREENS
 * ============================================================================ */
const LedgerViewerCtx = createContext(null);

function LdScreen({ name, label, eager = false, className = "" }) {
  const openViewer = useContext(LedgerViewerCtx);
  const screen = LEDGER_SCREENS[name];
  return (
    <figure className={`ld-screen ${className}`}>
      <button
        type="button"
        data-cursor="image"
        aria-label={`Enlarge ${label}`}
        aria-haspopup="dialog"
        onClick={() => openViewer({ name, label })}
      >
        <img
          className="ledger-artwork"
          src={screen.src}
          width={screen.width}
          height={screen.height}
          alt={`Ledger ${label} — original beta design export`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </button>
      <figcaption>
        <span>{label}</span>
        <span aria-hidden="true">↗</span>
      </figcaption>
    </figure>
  );
}

const LEDGER_LIBRARY = [
  ["manual-edit", "Edit a manual entry"],
  ["add-category", "Create an entity category"],
  ["category-details", "Category details"],
  ["manage-entities", "Manage entities"],
  ["add-entity", "Create an entity"],
  ["add-bank", "Create a bank account"],
  ["cash-account", "Create a cash account"],
  ["account-details", "Account details"],
  ["types", "Manage types"],
  ["currencies", "Manage currencies"],
  ["split-alternate", "Alternate split treatment"],
  ["unallocated-entity", "Unallocated / entity perspective"],
];

function LedgerStudy({ project }) {
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const [activeScreen, setActiveScreen] = useState(null);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("ld-seen");
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.05 },
    );
    rootRef.current.querySelectorAll("[data-ld-reveal]").forEach((el) => {
      el.classList.add("ld-awaiting");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!activeScreen || !dialogRef.current) return;
    const dlg = dialogRef.current;
    const prev = document.body.style.overflow;
    if (!dlg.open) dlg.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dlg.open) dlg.close();
      document.body.style.overflow = prev;
    };
  }, [activeScreen]);

  return (
    <LedgerViewerCtx.Provider value={setActiveScreen}>
      <article
        className="ld-story"
        ref={rootRef}
        data-story-layout="ledger-working-system"
      >
        <header className="ld-cover" data-story-block="ledger-working-cover">
          <div className="ld-running">
            <Link to="/projects">← SELECTED WORK</Link>
            <span>04 / IN-HOUSE PRODUCT</span>
            <span className="ld-beta">BETA / ONGOING</span>
          </div>
          <div className="ld-cover__heading">
            <h1 className="page-heading" tabIndex={-1}>
              Ledger<span aria-hidden="true">.</span>
            </h1>
            <p>{project.headline}</p>
          </div>
          <div className="ld-cover__stage">
            <span className="ld-cover__annotation ld-cover__annotation--left">
              ACCOUNTS
              <br />
              ENTITIES
              <br />
              TRANSACTIONS
            </span>
            <LdScreen name="home-personal" label="Personal overview" eager />
            <LdScreen name="home-business" label="Business overview" eager />
            <span className="ld-cover__annotation ld-cover__annotation--right">
              A SYSTEM
              <br />
              IN THE MAKING.
              <br />
              <small>DESIGN / DEVELOPMENT / BETA</small>
            </span>
          </div>
          <div className="ld-cover__foot">
            <span>Original beta designs / Select a screen to enlarge</span>
            <span>UI/UX · Information architecture · Front-end development</span>
          </div>
        </header>

        <section
          className="ld-context"
          data-story-block="ledger-product-structure"
          aria-labelledby="challenge-title"
        >
          <div data-ld-reveal="">
            <span className="ld-label">
              THE PRODUCT / CURRENTLY IN DEVELOPMENT
            </span>
            <h2 id="challenge-title">
              A record.
              <br />
              <em>
                And everything
                <br />
                it connects to.
              </em>
            </h2>
          </div>
          <div className="ld-context__copy" data-ld-reveal="">
            <p>{project.intro}</p>
            <p>{project.challenge}</p>
            <div className="ld-scope">
              <span className="ld-label">MY CONTRIBUTION</span>
              <p>{project.contributionText}</p>
            </div>
          </div>
          <div
            className="ld-relationships"
            role="group"
            aria-label="Ledger connects accounts, transactions, entities, and categories"
          >
            <span>Accounts</span>
            <i aria-hidden="true">↔</i>
            <span>Transactions</span>
            <i aria-hidden="true">↔</i>
            <span>Entities &amp; categories</span>
          </div>
        </section>

        <section
          className="ld-entry"
          data-story-block="ledger-entry-points"
          aria-labelledby="ld-entry-title"
        >
          <div className="ld-entry__copy" data-ld-reveal="">
            <span className="ld-label">01 / BRING THE RECORDS IN</span>
            <h2 id="ld-entry-title">
              Two ways in.
              <br />
              <em>A connected view.</em>
            </h2>
            <p>
              The dashboard offers manual entry and imported transactions. A
              manual record captures an account, debit or credit, date, amount,
              and description; the import view brings transaction records into a
              list.
            </p>
            <div className="ld-margin-note">
              <span>DESIGN FOCUS</span>
              <p>
                Keep the entry point close to the records it creates, while
                giving each input method its own space.
              </p>
            </div>
          </div>
          <div className="ld-entry__screens" data-ld-reveal="">
            <LdScreen name="dashboard" label="01 / Quick actions" />
            <LdScreen name="manual-entry" label="02 / Manual entry" />
            <LdScreen name="imports" label="03 / Imported transactions" />
          </div>
        </section>

        <section
          className="ld-contexts"
          data-story-block="ledger-account-entity-lenses"
          aria-labelledby="ld-contexts-title"
        >
          <div className="ld-section-head" data-ld-reveal="">
            <span className="ld-label">02 / FOLLOW THE RELATIONSHIP</span>
            <h2 id="ld-contexts-title">
              One set of records.
              <br />
              <em>More than one lens.</em>
            </h2>
            <p>
              Accounts show transactions and associated entities. Entity details
              offer categories, transactions, and accounts. These parallel views
              make the relationships part of the navigation.
            </p>
          </div>
          <div className="ld-lenses">
            <div className="ld-lens" data-ld-reveal="">
              <span className="ld-label">THE ACCOUNT PERSPECTIVE</span>
              <div>
                <LdScreen name="accounts" label="Account list" />
                <LdScreen
                  name="account-transactions"
                  label="Account / transactions"
                />
                <LdScreen name="account-entities" label="Account / entities" />
              </div>
            </div>
            <div className="ld-lens" data-ld-reveal="">
              <span className="ld-label">THE ENTITY PERSPECTIVE</span>
              <div>
                <LdScreen name="entities" label="Entity list" />
                <LdScreen
                  name="entity-categories"
                  label="Entity / categories"
                />
                <LdScreen name="entity-accounts" label="Entity / accounts" />
              </div>
            </div>
          </div>
        </section>

        <section
          className="ld-allocation"
          data-story-block="ledger-allocation-detail"
          aria-labelledby="ld-allocation-title"
        >
          <div className="ld-allocation__heading" data-ld-reveal="">
            <span className="ld-label">03 / GIVE THE AMOUNT A CONTEXT</span>
            <h2 id="ld-allocation-title">
              The total
              <br />
              <em>is a beginning.</em>
            </h2>
            <p>
              Unallocated records, entity and category selectors, and a split
              sheet expose the work of assigning a transaction. The split design
              shows an amount divided into three parts.
            </p>
          </div>
          <div className="ld-allocation__workbench" data-ld-reveal="">
            <LdScreen
              name="unallocated-account"
              label="A record awaiting allocation"
            />
            <LdScreen
              name="split"
              label="Inspect the split"
              className="ld-screen--sheet"
            />
            <div className="ld-picker-pair">
              <LdScreen name="entity-picker" label="Choose an entity" />
              <LdScreen name="category-picker" label="Choose a category" />
            </div>
          </div>
          <div className="ld-decision-notes">
            {project.decisions.map((dec) => (
              <article key={dec.title}>
                <h3>{dec.title}</h3>
                <p>{dec.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="ld-filtering"
          data-story-block="ledger-refine-view"
          aria-labelledby="ld-filter-title"
        >
          <div className="ld-filtering__visual" data-ld-reveal="">
            <LdScreen
              name="entity-transactions"
              label="Transactions in context"
            />
            <LdScreen
              name="filters"
              label="Category, account & date filters"
              className="ld-screen--sheet"
            />
            <LdScreen
              name="filter-chips"
              label="An alternate selection treatment"
              className="ld-screen--sheet"
            />
          </div>
          <div className="ld-filtering__copy" data-ld-reveal="">
            <span className="ld-label">04 / FIND THE RELEVANT RECORDS</span>
            <h2 id="ld-filter-title">
              Change the view.
              <br />
              <em>Keep the context.</em>
            </h2>
            <p>
              The filter designs cover categories, accounts, and a date range,
              with apply and reset actions. The supplied variants explore
              checkbox and chip treatments for selections.
            </p>
            <p className="ld-caption">
              Design alternatives shown together. They are not presented as a
              measured before-and-after result.
            </p>
          </div>
        </section>

        <section
          className="ld-access"
          data-story-block="ledger-access-boundaries"
          aria-labelledby="ld-access-title"
        >
          <div className="ld-section-head" data-ld-reveal="">
            <span className="ld-label">05 / DEFINE THE BOUNDARIES</span>
            <h2 id="ld-access-title">
              An account.
              <br />
              An entity.
              <br />
              <em>A level of access.</em>
            </h2>
            <p>
              The settings distinguish account access, entity access, and
              navigation access. The controls make these separate
              responsibilities visible within the mobile interface.
            </p>
          </div>
          <div className="ld-access__screens" data-ld-reveal="">
            <LdScreen name="entity-access" label="Entity access controls" />
            <LdScreen name="account-access" label="Account access controls" />
            <LdScreen
              name="navigation-access"
              label="User navigation access"
            />
          </div>
          <div className="ld-priorities">
            {project.priorities.map((pr) => (
              <article key={pr.title}>
                <h3>{pr.title}</h3>
                <p>{pr.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="ld-settings"
          data-story-block="ledger-supporting-settings"
          aria-labelledby="ld-settings-title"
        >
          <div className="ld-settings__intro" data-ld-reveal="">
            <div>
              <span className="ld-label">06 / THE PARTS BEHIND THE RECORDS</span>
              <h2 id="ld-settings-title">
                A working system.
                <br />
                <em>Down to the settings.</em>
              </h2>
            </div>
            <p>
              Entity and account setup, categories, types, users, and currencies
              provide the supporting structure. The collection below brings
              selected beta screens together for closer inspection.
            </p>
          </div>
          <div className="ld-settings__pair" data-ld-reveal="">
            <LdScreen name="settings" label="Settings / the system overview" />
            <LdScreen name="users" label="Users / management list" />
          </div>
          <details className="ld-library">
            <summary>
              Explore the supporting design screens{" "}
              <span aria-hidden="true">+</span>
            </summary>
            <div className="ld-library__grid">
              {LEDGER_LIBRARY.map(([key, label]) => (
                <LdScreen key={key} name={key} label={label} />
              ))}
            </div>
          </details>
        </section>

        <section
          className="ld-status"
          data-story-block="ledger-beta-progress"
          aria-labelledby="outcome-title"
        >
          <div data-ld-reveal="">
            <span className="ld-label">THE CURRENT CHAPTER / IN-HOUSE BETA</span>
            <h2 id="outcome-title">
              Still building.
              <br />
              <em>Still refining.</em>
            </h2>
            <span className="ld-status__badge">{project.status}</span>
            <p>{project.outcome}</p>
          </div>
          <aside data-ld-reveal="">
            <span className="ld-label">WHERE THE WORK STANDS</span>
            <p>{project.constraint}</p>
            <span className="ld-label">WHAT THE WORK KEEPS BRINGING INTO FOCUS</span>
            <p>{project.reflection}</p>
            <p className="ld-caption">
              Original design exports show the current exploration, including
              sample values and alternative treatments.
            </p>
          </aside>
        </section>
      </article>

      <dialog
        ref={dialogRef}
        className="ld-viewer"
        aria-labelledby="ld-viewer-title"
        onCancel={(e) => {
          e.preventDefault();
          setActiveScreen(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveScreen(null);
        }}
      >
        <header>
          <h2 id="ld-viewer-title">
            {activeScreen?.label || "Ledger screen detail"}
          </h2>
          <button type="button" onClick={() => setActiveScreen(null)}>
            Close ×
          </button>
        </header>
        {activeScreen && (
          <img
            src={LEDGER_SCREENS[activeScreen.name].src}
            width={LEDGER_SCREENS[activeScreen.name].width}
            height={LEDGER_SCREENS[activeScreen.name].height}
            alt={`Enlarged Ledger ${activeScreen.label}`}
          />
        )}
        <p>Original beta design export · Scroll to inspect · Escape to close</p>
      </dialog>
    </LedgerViewerCtx.Provider>
  );
}

/* ============================================================================
 * UP NEXT CASE STUDY NAV BAR + MAIN ROUTER DISPATCHER
 * ============================================================================ */
function CaseNextNav({ currentIdx }) {
  const next = projects[(currentIdx + 1) % projects.length];
  return (
    <nav className="case-next" aria-label="Case-study navigation">
      <Link className="case-next__back" to="/projects">
        ← Back to selected work
      </Link>
      <Link className="case-next__project" to={`/projects/${next.id}`}>
        <span className="case-label">
          UP NEXT · {next.index} / 0{projects.length}
        </span>
        <span className="case-next__title">
          {next.title} <ArrowUpRight className="work-arrow" />
        </span>
        <small>{next.shortLabel}</small>
      </Link>
    </nav>
  );
}

export default function CaseStudyPage() {
  const { id } = useParams();
  const project = findProjectBySlug(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIdx = projects.findIndex((p) => p.id === project.id);

  const studyMap = {
    supertuffmenus: {
      cls: "stm-study",
      body: <SuperTuffMenusStudy project={project} />,
    },
    xlr8: {
      cls: "xr-study",
      body: <Xlr8Study project={project} />,
    },
    helpi: {
      cls: "hp-study",
      body: <HelpiStudy project={project} />,
    },
    ledger: {
      cls: "ld-study",
      body: <LedgerStudy project={project} />,
    },
  };

  const active = studyMap[project.id];

  return (
    <div className={active.cls}>
      <main>{active.body}</main>
      <CaseNextNav currentIdx={currentIdx} />
      {/* Universal Home Footer across all 7 pages */}
      <HumanFooterConnect />
    </div>
  );
}
