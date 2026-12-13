import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";

const MADHUUX_META = {
  ledger: {
    eyebrow: "01 / PRODUCT DESIGN · LEDGER WORKFLOWS",
    hook: "Accounts in context.",
  },
  "supertuff-menus": {
    eyebrow: "02 / E-COMMERCE · SHOPIFY",
    hook: "Made to last.",
  },
  helpi: {
    eyebrow: "03 / SERVICE PRODUCT · MULTI-ROLE UX",
    hook: "Everyday, connected.",
  },
  axlr8: {
    eyebrow: "04 / MOBILE APP · CONCEPT",
    hook: "Beyond race day.",
  },
};

/**
 * Products / Selected Work Section
 * Blends the exact editorial typography & left director spine of `madhuux.vercel.app/projects`
 * ("Different questions. Considered answers.") with the asymmetric Golden-Ratio (1.618fr : 1fr)
 * multi-tile contact-sheet grid from the zip inspiration (#4).
 */
export default function MadhuProductsSection() {
  const orderedIds = ["ledger", "supertuff-menus", "helpi", "axlr8"];
  const featured = orderedIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section
      id="selected-work"
      aria-label="Selected work"
      className="madhu-dark-canvas relative text-cream pb-24 sm:pb-32 overflow-hidden"
    >
      {/* Director Line Entering Directly From the Timeline Above! */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div aria-hidden="true" className="flex flex-col items-start pl-1 sm:pl-2">
          <div className="h-14 sm:h-20 w-[2px] bg-gradient-to-b from-terracotta to-cream/35" />
          <div className="size-2.5 bg-terracotta" />
        </div>

        {/* =================================================================
            EXACT `madhuux.vercel.app/projects` EDITORIAL HEADER
           ================================================================= */}
        <header className="mt-8 pb-14 sm:pb-20 border-b border-cream/10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/45">
            SELECTED WORK / 01—04
          </p>

          <h2 className="mt-5 text-4xl sm:text-6xl md:text-7xl tracking-[-0.03em] leading-[1.02]">
            <span className="block font-sans font-semibold text-cream">
              Different questions.
            </span>
            <span className="block font-serif font-normal text-cream/65 mt-1">
              Considered answers.
            </span>
          </h2>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-base sm:text-lg font-medium text-cream/90">
                Four projects, connected by curiosity.
              </p>
              <p className="mt-1 text-sm sm:text-base text-cream/45">
                Interfaces, systems, and the thinking behind them.
              </p>
            </div>

            <Link
              to="/work"
              data-cursor="ALL 05"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-cream/85 hover:border-terracotta hover:bg-terracotta hover:text-white transition-colors"
            >
              <span>View All 05 Case Studies</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </header>

        {/* =================================================================
            LEFT DIRECTOR SPINE + GOLDEN-RATIO ASYMMETRIC GRID SHOWCASES
           ================================================================= */}
        <div className="relative mt-14 sm:mt-20 pl-5 sm:pl-9">
          {/* Continuous Dotted Director Spine (Just like madhuux.vercel.app/projects!) */}
          <div
            aria-hidden="true"
            className="absolute left-1.5 sm:left-2.5 top-2 bottom-0 w-px border-l border-dashed border-cream/22"
          />

          <div className="space-y-20 sm:space-y-28">
            {featured.map((project, idx) => {
              const meta = MADHUUX_META[project.id] || {
                eyebrow: `0${idx + 1} / PRODUCT DESIGN`,
                hook: project.tagline,
              };
              const secA = project.secondaryImages?.[0];
              const secB = project.secondaryImages?.[1];
              const flipGrid = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Square Station Node on the Left Director Line */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 sm:-left-8 top-1.5 size-2.5 bg-cream"
                  />

                  {/* Top Eyebrow Row (`madhuux.vercel.app` layout) */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
                      {meta.eyebrow}
                    </span>
                    <Link
                      to={`/work/${project.id}`}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cream/55 hover:text-terracotta transition-colors"
                    >
                      <span>{project.year}</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>

                  {/* Warm Cream Editorial Mat + Golden Ratio (1.618fr : 1fr) Multi-Tile Grid */}
                  <Link
                    to={`/work/${project.id}`}
                    data-cursor="READ CASE"
                    className="group block rounded-sm bg-[#E8E2D7] p-2.5 sm:p-4 transition-colors hover:bg-[#F3EFE6] focus:outline-none"
                  >
                    <div
                      className={`grid grid-cols-1 gap-2.5 sm:gap-3.5 ${
                        flipGrid
                          ? "md:grid-cols-[1fr_1.618fr]"
                          : "md:grid-cols-[1.618fr_1fr]"
                      }`}
                    >
                      {/* Primary Hero UI Tile (1.618 Golden Proportion) */}
                      <div
                        className={`overflow-hidden bg-[#171513] aspect-[16/10] ${
                          flipGrid ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.tagline}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </div>

                      {/* Stacked Secondary Workflow Tiles (1.0 Golden Proportion — Zip #4 Grid Collage!) */}
                      <div
                        className={`grid grid-cols-2 md:grid-cols-1 gap-2.5 sm:gap-3.5 ${
                          flipGrid ? "md:order-1" : "md:order-2"
                        }`}
                      >
                        {secA && (
                          <div className="overflow-hidden bg-[#171513] aspect-[16/9] md:aspect-auto md:h-full">
                            <img
                              src={secA}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                        )}
                        {secB && (
                          <div className="overflow-hidden bg-[#171513] aspect-[16/9] md:aspect-auto md:h-full">
                            <img
                              src={secB}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>

                  {/* Clean Editorial Caption & Honest Context Row Below Mat */}
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
                    <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-cream">
                        <Link
                          to={`/work/${project.id}`}
                          className="hover:text-terracotta transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <span className="font-serif italic text-xl sm:text-2xl text-cream/60">
                        {meta.hook}
                      </span>
                    </div>

                    <p className="md:col-span-5 text-xs sm:text-sm leading-relaxed text-cream/55">
                      {project.whyItsHere}
                    </p>

                    <div className="md:col-span-2 flex md:justify-end items-center gap-3">
                      <Link
                        to={`/work/${project.id}`}
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-terracotta hover:text-cream transition-colors"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
