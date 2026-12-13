import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";

/**
 * Abstract Architectural Mosaic Selected Work Section
 * - Stepped 9-tile architectural constellation with XLR8 as Flagship #01
 * - Features all 4 authentic case studies (XLR8, SuperTuff Menus, HELPI, Ledger)
 *   paired with untouched detail fragments from MadhuB76/Designer
 * - Strictly 2 fonts (Cabin Sketch + Plus Jakarta Sans), zero italics, zero years
 */
export default function MadhuProductsSection() {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const [hoveredId, setHoveredId] = useState(null);

  const activeProject = (hoveredId && byId[hoveredId]) || byId.xlr8 || projects[0];

  // Stepped asymmetric mosaic tiles — explicit col-start / col-end + items-start guarantees crisp 14px gutters
  const mosaicTiles = [
    // Row 1 (top stepped cluster: columns 3..10)
    {
      key: "supertuff-hero",
      projectId: "supertuffmenus",
      img: byId.supertuffmenus?.image,
      isPrimary: true,
      gridClass: "lg:col-start-3 lg:col-end-6 lg:row-start-1 aspect-[4/3]",
    },
    {
      key: "ledger-hero",
      projectId: "ledger",
      img: byId.ledger?.image,
      isPrimary: true,
      gridClass: "lg:col-start-6 lg:col-end-9 lg:row-start-1 aspect-[4/3]",
    },
    {
      key: "supertuff-detail",
      projectId: "supertuffmenus",
      img: byId.supertuffmenus?.secondaryImages?.[0] || byId.supertuffmenus?.image,
      isPrimary: false,
      gridClass: "hidden lg:block lg:col-start-9 lg:col-end-11 lg:row-start-1 self-end aspect-[4/3]",
    },

    // Row 2 (wide central stepped band — Flagship XLR8 anchored in the grand focal centerpiece!)
    {
      key: "ledger-detail-a",
      projectId: "ledger",
      img: byId.ledger?.secondaryImages?.[1] || byId.ledger?.image,
      isPrimary: false,
      gridClass: "hidden lg:block lg:col-start-1 lg:col-end-3 lg:row-start-2 self-start aspect-square",
    },
    {
      key: "xlr8-detail-a",
      projectId: "xlr8",
      img: byId.xlr8?.secondaryImages?.[0] || byId.xlr8?.image,
      isPrimary: false,
      gridClass: "hidden lg:block lg:col-start-3 lg:col-end-5 lg:row-start-2 aspect-[4/5]",
    },
    {
      key: "xlr8-hero",
      projectId: "xlr8",
      img: byId.xlr8?.image,
      isPrimary: true,
      gridClass: "lg:col-start-5 lg:col-end-9 lg:row-start-2 aspect-[4/3]",
    },
    {
      key: "helpi-hero",
      projectId: "helpi",
      img: byId.helpi?.image,
      isPrimary: true,
      gridClass: "lg:col-start-9 lg:col-end-12 lg:row-start-2 aspect-[4/3]",
    },
    {
      key: "helpi-detail",
      projectId: "helpi",
      img: byId.helpi?.secondaryImages?.[1] || byId.helpi?.image,
      isPrimary: false,
      gridClass: "hidden lg:block lg:col-start-12 lg:col-end-13 lg:row-start-2 self-start aspect-[1/2]",
    },

    // Row 3 (bottom stepped anchor fragment: columns 3..4)
    {
      key: "xlr8-detail-b",
      projectId: "xlr8",
      img: byId.xlr8?.secondaryImages?.[1] || byId.xlr8?.image,
      isPrimary: false,
      gridClass: "hidden lg:block lg:col-start-3 lg:col-end-5 lg:row-start-3 aspect-[4/3]",
    },
  ];

  return (
    <section
      id="selected-work"
      aria-label="Selected work"
      className="madhu-dark-canvas relative text-cream pb-24 sm:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Director Line Entering From The Journey So Far */}
        <div aria-hidden="true" className="flex flex-col items-start pl-1 sm:pl-2">
          <div className="h-12 sm:h-16 w-[2.5px] bg-gradient-to-b from-terracotta via-terracotta/70 to-cream/30" />
          <div className="size-2.5 rounded-full bg-terracotta" />
        </div>

        {/* Tucked Minimal Top-Left Gallery Caption */}
        <header className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">
              Selected Work
            </p>
            <h2 className="mt-1.5 font-sketch text-3xl sm:text-5xl font-bold uppercase tracking-wide text-cream leading-none">
              Chaos Turned Into Craft
            </h2>
            <p className="mt-2 font-sans text-xs sm:text-sm font-medium text-cream/60 max-w-md">
              Hover any fragment to trace the work — click to open the full case study.
            </p>
          </div>

          <Link
            to="/projects"
            data-cursor="ALL WORK"
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-cream hover:border-terracotta hover:bg-terracotta hover:text-white transition-all"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </header>

        {/* =================================================================
            STEPPED ABSTRACT ARCHITECTURAL MOSAIC CONSTELLATION
           ================================================================= */}
        <div
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-3.5 items-start"
          onMouseLeave={() => setHoveredId(null)}
        >
          {mosaicTiles.map((tile, idx) => {
            const proj = byId[tile.projectId];
            if (!proj) return null;
            const isHighlighted = !hoveredId || hoveredId === tile.projectId;
            const isFocused = hoveredId === tile.projectId;

            return (
              <motion.div
                key={tile.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`w-full min-w-0 ${tile.gridClass}`}
              >
                <Link
                  to={`/projects/${proj.id}`}
                  onMouseEnter={() => setHoveredId(proj.id)}
                  onFocus={() => setHoveredId(proj.id)}
                  data-cursor={proj.title.toUpperCase()}
                  className={`group relative block h-full w-full overflow-hidden rounded-[6px] border transition-all duration-300 focus:outline-none ${
                    isFocused
                      ? "border-terracotta shadow-[0_14px_36px_rgba(230,80,39,0.22)]"
                      : "border-cream/15 hover:border-terracotta/70"
                  } ${isHighlighted ? "opacity-100" : "opacity-35"}`}
                >
                  <img
                    src={tile.img}
                    alt={`${proj.title} — ${proj.category}`}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                      isFocused ? "scale-[1.05]" : "group-hover:scale-[1.04]"
                    }`}
                  />

                  {/* High-contrast espresso scrim + crisp corner label on primary project tiles */}
                  {tile.isPrimary ? (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#110F0D] via-[#110F0D]/88 to-transparent pt-10 px-3.5 pb-3.5 sm:px-4 sm:pb-4">
                      <div className="flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                            {proj.index} · {proj.isFlagship ? "FLAGSHIP" : proj.category}
                          </span>
                          <h3 className="mt-0.5 font-sketch text-xl sm:text-2xl font-bold tracking-wide text-cream leading-tight truncate">
                            {proj.title}
                          </h3>
                        </div>
                        <span
                          className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                            isFocused
                              ? "border-terracotta bg-terracotta text-white translate-x-0.5 -translate-y-0.5"
                              : "border-cream/30 bg-espresso/60 text-cream"
                          }`}
                        >
                          <ArrowUpRight className="size-3.5" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                        isFocused
                          ? "bg-terracotta/12 opacity-100"
                          : "bg-espresso/20 opacity-45"
                      }`}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}

          {/* Tucked Live Project Colophon inside Row 3's Open Negative Space */}
          <div className="sm:col-span-2 lg:col-start-5 lg:col-end-12 lg:row-start-3 flex flex-col justify-between rounded-[6px] border border-cream/12 bg-cream/[0.03] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {projects.map((proj) => {
                  const isActive = activeProject?.id === proj.id;
                  return (
                    <Link
                      key={`pill-${proj.id}`}
                      to={`/projects/${proj.id}`}
                      onMouseEnter={() => setHoveredId(proj.id)}
                      className={`rounded-full px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider transition-all ${
                        isActive
                          ? "bg-terracotta text-white"
                          : "bg-cream/10 text-cream/75 hover:bg-cream/20 hover:text-cream"
                      }`}
                    >
                      {proj.index} · {proj.title}
                    </Link>
                  );
                })}
              </div>
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-cream/45">
                {activeProject?.status}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="font-sketch text-2xl sm:text-3xl font-bold text-cream leading-tight">
                  {activeProject?.title}
                </p>
                <p className="mt-1 font-sans text-xs sm:text-sm font-medium leading-relaxed text-cream/70">
                  {activeProject?.summary}
                </p>
              </div>

              <Link
                to={`/projects/${activeProject?.id || "xlr8"}`}
                className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-espresso hover:bg-terracotta hover:text-white transition-colors"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
