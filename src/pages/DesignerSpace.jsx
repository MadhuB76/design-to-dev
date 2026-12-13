import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { categories, projects } from "../data/projects";
import HumanFooterConnect from "../components/home/HumanFooterConnect";

const STATUS_BADGE = {
  concept: "border-terracotta/50 bg-terracotta/15 text-terracotta",
  live: "border-emerald-400/40 bg-emerald-400/12 text-emerald-300",
  beta: "border-amber-400/45 bg-amber-400/12 text-amber-300",
  active: "border-sky-400/45 bg-sky-400/12 text-sky-300",
};

/**
 * Dedicated Projects Hub (`/projects`)
 * - Showcases all 4 authentic case studies sourced from MadhuB76/Designer
 * - Led by #01 XLR8 (Flagship), followed by SuperTuff Menus, HELPI, and Ledger
 * - Strict 2 fonts (Cabin Sketch + Plus Jakarta Sans), zero years, zero locations, Universal Footer
 */
export default function DesignerSpace() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  return (
    <div className="madhu-dark-canvas min-h-screen text-cream">
      <main className="mx-auto max-w-7xl px-6 sm:px-10 pt-10 sm:pt-14 pb-24">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/12 pb-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-cream/55">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-cream/80 hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back Home</span>
          </Link>
          <span>Selected Work · 01—0{projects.length}</span>
        </div>

        {/* Editorial Hero Header */}
        <header className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 lg:items-end pb-12 border-b border-cream/12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/45 bg-terracotta/15 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
              UI/UX &amp; Systems Product Designer
            </span>

            <h1 className="mt-4 font-sketch text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.96] tracking-wide text-cream">
              Different Questions.
              <span className="block text-terracotta mt-1">
                Considered Answers.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl font-sans text-sm sm:text-base font-medium leading-relaxed text-cream/70">
              Four real projects — untouched original proofs, exact ownership,
              the problem before the pixels, what worked well, and the honest
              constraints and hard lessons that shaped how I design today.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "bg-terracotta text-white shadow-md"
                      : "border border-cream/18 bg-cream/5 text-cream/75 hover:border-terracotta hover:text-cream"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </header>

        {/* Golden-Ratio Alternating Editorial Project Showcases */}
        <div className="mt-14 sm:mt-16 space-y-20 sm:space-y-24">
          {filtered.map((project, idx) => {
            const flip = idx % 2 === 1;
            const secA = project.secondaryImages?.[0];
            const secB = project.secondaryImages?.[1];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-16 sm:pb-20 border-b border-cream/10 last:border-b-0 last:pb-0"
              >
                {/* Untouched Proof Collage Column */}
                <div
                  className={`lg:col-span-7 ${
                    flip ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    to={`/projects/${project.id}`}
                    data-cursor="OPEN CASE"
                    className="group block focus:outline-none"
                  >
                    <div className="grid grid-cols-12 gap-3 items-start">
                      {/* Primary Proof Tile */}
                      <div className="col-span-12 overflow-hidden rounded-xl border border-cream/15 bg-[#191715] aspect-[16/10]">
                        <img
                          src={project.image}
                          alt={`${project.title} — original project proof`}
                          loading={idx === 0 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Two Supporting Detail Proof Fragments */}
                      {secA && (
                        <div className="col-span-7 overflow-hidden rounded-lg border border-cream/12 bg-[#191715] aspect-[16/9]">
                          <img
                            src={secA}
                            alt={`${project.title} — process and interface detail`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      )}
                      {secB && (
                        <div className="col-span-5 overflow-hidden rounded-lg border border-cream/12 bg-[#191715] aspect-[16/12]">
                          <img
                            src={secB}
                            alt={`${project.title} — system detail`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      )}
                    </div>
                  </Link>
                </div>

                {/* Editorial Story & Honest Signal Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    flip ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-xs font-extrabold tracking-[0.18em] text-terracotta">
                      {project.index}
                    </span>

                    {project.isFlagship && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
                        <Sparkles className="size-3" />
                        Flagship Project
                      </span>
                    )}

                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider ${
                        STATUS_BADGE[project.statusTone] || STATUS_BADGE.concept
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-cream/50">
                      {project.shortLabel}
                    </p>
                    <h2 className="mt-1 font-sketch text-4xl sm:text-5xl font-bold tracking-wide text-cream leading-none">
                      <Link
                        to={`/projects/${project.id}`}
                        className="hover:text-terracotta transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2 font-sans text-base sm:text-lg font-semibold text-cream/90">
                      {project.headline}
                    </p>
                  </div>

                  <p className="font-sans text-sm font-medium leading-relaxed text-cream/68">
                    {project.summary}
                  </p>

                  {/* Exact Scope Box */}
                  <div className="rounded-xl border border-cream/12 bg-cream/[0.03] p-4">
                    <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                      Exact Ownership &amp; Scope
                    </span>
                    <p className="mt-1 font-sans text-xs font-medium leading-relaxed text-cream/80">
                      {project.exactRole}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cream/15 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-cream/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      to={`/projects/${project.id}`}
                      data-cursor="READ CASE"
                      className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-espresso hover:bg-terracotta hover:text-white transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="size-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-cream/85 hover:border-terracotta hover:text-terracotta transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>

      {/* Universal Home Footer */}
      <HumanFooterConnect />
    </div>
  );
}
