import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

const STATUS_STYLES = {
  active: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  live: "border-teal/40 bg-teal/15 text-teal",
  honest: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  concept: "border-white/20 bg-white/5 text-[#F4EFE6]/80",
};

/**
 * Editorial layered-collage project showcase inspired by the Tetsuo & Swiss-archive references,
 * tailored to fix UX portfolio anti-patterns:
 * - Bigger, clearer UI previews (no tiny phone-frame bloat)
 * - Highlights Most Recent project
 * - States Exact Role + "Why it's here" upfront
 * - Honest status tag with zero fabricated metrics
 */
export default function ProjectCollageCard({ project, reverse = false }) {
  const secondaryA = project.secondaryImages?.[0];
  const secondaryB = project.secondaryImages?.[1];

  return (
    <article
      className={`group relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 py-10 sm:py-14 border-b border-white/10 last:border-b-0`}
    >
      {/* Layered Collage Visual Column */}
      <div
        className={`relative lg:col-span-7 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <Link
          to={`/work/${project.id}`}
          className="relative block pb-8 sm:pb-10 pr-4 sm:pr-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion rounded-xl"
          aria-label={`Read ${project.title} case study`}
        >
          {/* Accent color backing block (Swiss/Tetsuo motif) */}
          <div
            aria-hidden="true"
            className="absolute -left-2 -top-2 h-24 w-24 sm:h-32 sm:w-32 rounded-lg opacity-85 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
            style={{ backgroundColor: project.accentColor || "#E2462A" }}
          />

          {/* Main Large UI Frame */}
          <div className="relative z-10 overflow-hidden rounded-xl border border-white/15 bg-[#1B1917] aspect-[16/10] shadow-2xl">
            <img
              src={project.image}
              alt={`${project.title} — ${project.tagline}`}
              width="1200"
              height="750"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>

          {/* Overlapping Secondary Detail Card (Bottom-Left) */}
          {secondaryA && (
            <div className="hidden sm:block absolute bottom-0 left-6 z-20 w-44 md:w-52 overflow-hidden rounded-lg border-2 border-[#121110] bg-[#1B1917] aspect-[16/10] shadow-xl transition-transform duration-300 group-hover:-translate-y-1.5">
              <img
                src={secondaryA}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover opacity-90 group-hover:opacity-100"
              />
            </div>
          )}

          {/* Overlapping Secondary Detail Card (Bottom-Right) */}
          {secondaryB && (
            <div className="hidden sm:block absolute bottom-2 right-0 z-20 w-36 md:w-44 overflow-hidden rounded-lg border-2 border-[#121110] bg-[#1B1917] aspect-[16/10] shadow-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              <img
                src={secondaryB}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          )}
        </Link>
      </div>

      {/* Editorial Copy & UX Signals Column */}
      <div
        className={`flex flex-col gap-4 lg:col-span-5 ${
          reverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {/* Top Meta Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-vermilion font-semibold">
            {project.index} / {project.year}
          </span>
          {project.isMostRecent && (
            <span className="inline-flex items-center gap-1 rounded-full bg-vermilion px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              <Sparkles className="size-3" />
              Most Recent
            </span>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              STATUS_STYLES[project.statusTone] || STATUS_STYLES.concept
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title & Hook */}
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F4EFE6]/50">
            {project.narrativeAngle} · {project.client}
          </span>
          <h3 className="mt-1 font-serif text-4xl sm:text-5xl tracking-tight text-[#F4EFE6] leading-[1.02]">
            <Link
              to={`/work/${project.id}`}
              className="hover:text-vermilion-coral transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-base font-medium text-[#F4EFE6]/85">
            {project.tagline}
          </p>
        </div>

        {/* Why It's Here + Exact Role (Fixing UX Portfolio Rules #3 & #6) */}
        <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-vermilion-coral">
              Why it’s here
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#F4EFE6]/80">
              {project.whyItsHere}
            </p>
          </div>
          <div className="border-t border-white/10 pt-2.5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#F4EFE6]/45">
              Exact role
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#F4EFE6]/70">
              {project.exactRole}
            </p>
          </div>
        </div>

        {/* Tags + CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link
            to={`/work/${project.id}`}
            className="inline-flex items-center gap-2 border border-[#F4EFE6]/30 bg-transparent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F4EFE6] transition-all hover:border-vermilion hover:bg-vermilion hover:text-white"
          >
            <span>Read case study</span>
            <ArrowUpRight className="size-4" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#F4EFE6]/60 hover:text-teal transition-colors"
            >
              <span>Live site</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
