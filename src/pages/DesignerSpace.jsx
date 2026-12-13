import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { categories, projects } from "../data/projects";
import { experienceHistory, profile } from "../data/archiveData";
import ProjectCollageCard from "../components/ProjectCollageCard";
import SiteFooter from "../components/SiteFooter";

export default function DesignerSpace() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  return (
    <div className="charcoal-grid min-h-screen text-[#F4EFE6]">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
        {/* Top Space Orientation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-widest text-[#F4EFE6]/60">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[#F4EFE6]/75 hover:text-vermilion-coral transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Personal Space</span>
          </Link>
          <span>Designer Space · Selected Work 01—0{projects.length}</span>
        </div>

        {/* Hero: Clear Specialty, Zero Generic Fluff */}
        <header className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-12 border-b border-white/12">
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full border border-vermilion/40 bg-vermilion/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-vermilion-coral">
              UI/UX & Systems Product Designer · {profile.location}
            </span>

            <h1 className="mt-4 font-serif text-5xl sm:text-7xl leading-[0.98] tracking-tight text-[#F4EFE6]">
              Different questions.
              <br />
              <span className="italic text-vermilion-coral">
                Considered answers.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F4EFE6]/75">
              I specialize in{" "}
              <strong className="font-semibold text-white">
                {profile.specialty}
              </strong>{" "}
              Each case study below explains why it’s included, my exact role,
              the problem before the UI, ideas we rejected, edge cases, and
              honest outcomes — good journeys and hard lessons alike.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <a
              href={profile.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-vermilion px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-vermilion-deep"
            >
              <Calendar className="size-4" />
              <span>Schedule a portfolio walk-through</span>
              <ArrowUpRight className="size-4" />
            </a>
            <p className="font-mono text-[11px] text-[#F4EFE6]/50">
              Currently at Sugarinc Network Solutions · Open to thoughtful roles
            </p>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "bg-[#F4EFE6] text-ink font-semibold"
                      : "border border-white/15 text-[#F4EFE6]/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#F4EFE6]/50">
            Showing {String(filteredProjects.length).padStart(2, "0")} case{" "}
            {filteredProjects.length === 1 ? "study" : "studies"}
          </span>
        </div>

        {/* Project Collage List */}
        <section aria-label="Case studies" className="mt-4">
          {filteredProjects.map((project, idx) => (
            <ProjectCollageCard
              key={project.id}
              project={project}
              reverse={idx % 2 === 1}
            />
          ))}
        </section>

        {/* Experience & Principles Section */}
        <section
          id="experience"
          className="mt-20 pt-16 border-t border-white/12 grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-vermilion-coral">
              <Briefcase className="size-3.5" />
              Experience & Practice
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl leading-tight">
              Shaped by real projects & engineering handoffs.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F4EFE6]/70">
              I took my first client gig at 20 and never stopped shipping.
              Working across both design systems and front-end code keeps my
              mockups grounded in what can actually be built and maintained.
            </p>

            {/* How I think — compact, anti-double-diamond */}
            <ul className="mt-6 space-y-2.5 text-sm text-[#F4EFE6]/80">
              {[
                "Problem and constraints before pixels",
                "Real flows, error states & role boundaries — not isolated hero screens",
                "Bring engineers in early so prototypes survive production",
                "Honest outcomes — zero fabricated impact percentages",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-vermilion-coral" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {experienceHistory.map((job) => (
              <article
                key={job.company}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#F4EFE6]">
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-vermilion-coral transition-colors"
                    >
                      <span>{job.company}</span>
                      <ArrowUpRight className="size-4 opacity-70" />
                    </a>
                  </h3>
                  <span className="font-mono text-xs text-vermilion-coral">
                    {job.duration}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#F4EFE6]/60">
                  {job.role}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#F4EFE6]/75 list-disc pl-5">
                  {job.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter dark />
    </div>
  );
}
