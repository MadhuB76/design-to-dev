import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Maximize2,
  Plus,
  XCircle,
} from "lucide-react";
import { projects } from "../data/projects";
import ArchiveDialog from "../components/ArchiveDialog";
import SiteFooter from "../components/SiteFooter";

// Support legacy route slug aliases cleanly
const SLUG_ALIASES = {
  "supertuff-menues": "supertuff-menus",
  supertuffmenus: "supertuff-menus",
  xlr8: "axlr8",
};

export default function CaseStudyPage() {
  const { id } = useParams();
  const normalizedId = SLUG_ALIASES[id] || id;
  const project = projects.find((p) => p.id === normalizedId);
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [normalizedId]);

  if (!project) {
    return (
      <div className="paper-grain flex min-h-[75vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-vermilion">
          404 · Not in the archive
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink">
          Couldn’t find that project
        </h1>
        <Link
          to="/work"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-vermilion transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Designer Space
        </Link>
      </div>
    );
  }

  const cs = project.caseStudy;
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="paper-grain min-h-screen text-ink">
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-20">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-vermilion transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>All Product Work</span>
          </Link>
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {project.index} / {project.narrativeAngle} · {project.year}
          </span>
        </div>

        {/* Hero Title & Metadata */}
        <header className="mt-8 sm:mt-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-vermilion/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-vermilion">
              {project.narrativeAngle}
            </span>
            <span className="rounded-full border border-ink/15 bg-[#FBF8F3] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-5xl sm:text-7xl leading-[0.98] tracking-tight text-ink">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-xl sm:text-2xl font-medium leading-snug text-ink/85">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
            {cs.intro}
          </p>

          {/* Exact Role / Scope / Services Strip */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-ink/12 py-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <dt className="font-mono text-[10px] uppercase tracking-widest text-vermilion">
                Exact Role & Scope
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                {project.exactRole}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Timeline & Client
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {cs.timeline}
                <span className="block text-xs text-ink-muted mt-0.5">
                  {project.client}
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Disciplines
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {cs.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-ink/12 bg-[#FBF8F3] px-2.5 py-0.5 text-[11px] font-medium text-ink"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* Optional Live Site CTA */}
          {cs.liveUrl && (
            <div className="mt-6">
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-vermilion transition-colors"
              >
                <span>Visit live storefront</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          )}
        </header>

        {/* Large, Crisp Hero UI Image (Click to Inspect Full Size) */}
        <figure className="mt-10">
          <button
            type="button"
            onClick={() =>
              setZoomImage({
                src: project.image,
                caption: `${project.title} — ${project.tagline}`,
              })
            }
            className="group relative block w-full overflow-hidden rounded-2xl border border-ink/15 bg-charcoal shadow-clipping focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
          >
            <img
              src={project.image}
              alt={`${project.title} interface overview`}
              fetchPriority="high"
              className="w-full h-auto object-cover"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-paper opacity-90 group-hover:bg-vermilion transition-colors">
              <Maximize2 className="size-3.5" />
              Zoom UI
            </span>
          </button>
        </figure>

        {/* ===================================================================
            30-SECOND SCANNABLE SUMMARY (Problem -> Research Shift -> Honest Outcome)
           =================================================================== */}
        <section
          aria-label="Executive summary"
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-ink/12 bg-[#FBF8F3] p-6 shadow-clipping">
            <p className="font-mono text-[10px] uppercase tracking-widest text-vermilion">
              01 · Problem Before Solution
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ink">
              {cs.tldr.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-[#FBF8F3] p-6 shadow-clipping">
            <p className="font-mono text-[10px] uppercase tracking-widest text-vermilion">
              02 · Research That Changed Design
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ink">
              {cs.tldr.researchAndShift}
            </p>
          </div>

          <div className="rounded-2xl border border-ink/15 bg-[#171513] p-6 text-[#F4EFE6] shadow-clipping">
            <p className="font-mono text-[10px] uppercase tracking-widest text-vermilion-coral">
              03 · Honest Outcome (No Fake Metrics)
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F4EFE6]/90">
              {cs.tldr.honestOutcome}
            </p>
          </div>
        </section>

        {/* ===================================================================
            REJECTED IDEAS & EDGE CASES (Directly addressing UX Portfolio Fixes)
           =================================================================== */}
        <section
          aria-label="Rejected ideas and edge cases"
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {/* Why We Rejected Certain Ideas */}
          {cs.rejectedIdeas?.length > 0 && (
            <div className="rounded-2xl border border-ink/12 bg-[#FBF8F3] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-vermilion">
                <XCircle className="size-4" />
                <span>Ideas Rejected & Trade-offs</span>
              </div>
              <div className="mt-4 space-y-3">
                {cs.rejectedIdeas.map((item) => (
                  <details
                    key={item.idea}
                    open
                    className="editorial-disclosure rounded-xl border border-ink/10 bg-paper p-4"
                  >
                    <summary className="flex items-start justify-between gap-3 text-sm font-bold text-ink">
                      <span>{item.idea}</span>
                      <Plus className="disclosure-chevron mt-0.5 size-4 shrink-0 text-vermilion transition-transform" />
                    </summary>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {item.whyRejected}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Error States & Edge Cases Designed */}
          {cs.edgeCases?.length > 0 && (
            <div className="rounded-2xl border border-ink/12 bg-[#FBF8F3] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink">
                <AlertTriangle className="size-4 text-vermilion" />
                <span>Error States & Edge Cases Handled</span>
              </div>
              <ul className="mt-4 space-y-3">
                {cs.edgeCases.map((edge) => (
                  <li
                    key={edge}
                    className="flex items-start gap-2.5 rounded-xl border border-ink/10 bg-paper p-4 text-xs sm:text-sm leading-relaxed text-ink"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-vermilion" />
                    <span>{edge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* ===================================================================
            CASE STUDY BODY: PRESENTATION BOARDS (AXLR8) OR CHAPTER WALKTHROUGH
           =================================================================== */}
        <section className="mt-16 pt-12 border-t border-ink/12">
          {cs.mode === "presentation" ? (
            <div>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-vermilion">
                    Full Visual Presentation · {cs.sections.length} Boards
                  </span>
                  <h2 className="mt-1 font-serif text-3xl sm:text-5xl text-ink">
                    Flows, visual identity & design system
                  </h2>
                </div>
                <p className="font-mono text-xs text-ink-muted">
                  Click any board to inspect full-screen
                </p>
              </div>

              {/* Jump Pills */}
              <div className="mb-8 flex flex-wrap gap-1.5">
                {cs.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-full border border-ink/12 bg-[#FBF8F3] px-2.5 py-1 font-mono text-[10px] text-ink-muted hover:border-vermilion hover:text-vermilion transition-colors"
                  >
                    {s.phase} {s.label}
                  </a>
                ))}
              </div>

              <div className="space-y-6">
                {cs.sections.map((board) => (
                  <figure
                    key={board.id}
                    id={board.id}
                    className="overflow-hidden rounded-2xl border border-ink/12 bg-[#121110] shadow-clipping"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setZoomImage({
                          src: board.image,
                          caption: `${board.phase} · ${board.label}`,
                        })
                      }
                      className="group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
                    >
                      <img
                        src={board.image}
                        alt={`${project.title} — ${board.label}`}
                        loading="lazy"
                        className="block w-full h-auto"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                        {board.phase} · Zoom ↗
                      </span>
                    </button>
                  </figure>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
              {/* Sticky Scannable Chapter Index */}
              <aside className="lg:sticky lg:top-24 lg:h-fit">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-4">
                  Chapters
                </p>
                <nav aria-label="Case study chapters">
                  <ul className="space-y-1.5 border-l border-ink/15 pl-4">
                    {cs.sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="group flex items-baseline gap-2.5 py-1 text-sm text-ink-muted hover:text-vermilion transition-colors"
                        >
                          <span className="font-mono text-[11px] text-vermilion">
                            {sec.phase}
                          </span>
                          <span className="font-medium group-hover:translate-x-0.5 transition-transform">
                            {sec.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>

              {/* Main Story Chapters with Large Zoomable UI */}
              <div className="space-y-16 sm:space-y-20">
                {cs.sections.map((section) => (
                  <article key={section.id} id={section.id}>
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
                      <span className="text-vermilion font-bold">
                        {section.phase}
                      </span>
                      <span className="h-px w-8 bg-ink/20" />
                      <span className="text-ink-muted">{section.label}</span>
                    </div>

                    <h2 className="mt-2 font-serif text-3xl sm:text-4xl leading-tight text-ink">
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-muted">
                      {section.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {section.image && (
                      <figure className="mt-6">
                        <button
                          type="button"
                          onClick={() =>
                            setZoomImage({
                              src: section.image,
                              caption: `${section.phase} · ${section.heading}`,
                            })
                          }
                          className="group relative block w-full overflow-hidden rounded-2xl border border-ink/12 bg-white shadow-clipping focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
                        >
                          <img
                            src={section.image}
                            alt={section.heading}
                            loading="lazy"
                            className="w-full h-auto object-cover"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="size-3" />
                            Inspect screen
                          </span>
                        </button>
                      </figure>
                    )}

                    {section.highlights && (
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {section.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-xl border border-ink/10 bg-[#FBF8F3] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-ink"
                          >
                            <Check className="mt-0.5 size-4 shrink-0 text-vermilion" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Next Project Card */}
        <Link
          to={`/work/${nextProject.id}`}
          className="group mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-ink/15 bg-[#171513] p-7 sm:p-10 text-[#F4EFE6] transition-colors hover:border-vermilion"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-vermilion-coral">
              Next Case Study · {nextProject.index}
            </span>
            <p className="mt-1 font-serif text-4xl sm:text-5xl">
              {nextProject.title}
            </p>
            <p className="mt-1 text-sm text-[#F4EFE6]/70">
              {nextProject.tagline}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-mono text-xs uppercase tracking-wider group-hover:bg-vermilion group-hover:border-vermilion transition-colors self-start sm:self-center">
            <span>Read next</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </main>

      <SiteFooter />

      {/* Full-Size UI Zoom Lightbox */}
      <ArchiveDialog
        open={Boolean(zoomImage)}
        onClose={() => setZoomImage(null)}
        titleId="zoom-ui-title"
        dark
      >
        {zoomImage && (
          <div className="p-4 sm:p-6">
            <h1
              id="zoom-ui-title"
              className="pr-10 font-mono text-xs uppercase tracking-wider text-[#F4EFE6]/75"
            >
              {zoomImage.caption}
            </h1>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src={zoomImage.src}
                alt={zoomImage.caption}
                className="w-full max-h-[75dvh] object-contain"
              />
            </div>
          </div>
        )}
      </ArchiveDialog>
    </div>
  );
}
