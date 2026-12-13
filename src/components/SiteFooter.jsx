import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, MessageSquare } from "lucide-react";
import { profile } from "../data/archiveData";

export default function SiteFooter({ dark = false }) {
  return (
    <footer
      className={`border-t ${
        dark
          ? "border-white/10 bg-[#121110] text-[#F4EFE6]"
          : "border-ink/12 bg-[#EDE5D8] text-ink"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Ridiculously Easy Contact Banner */}
        <div
          className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-14 border-b ${
            dark ? "border-white/10" : "border-ink/12"
          }`}
        >
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-vermilion">
              Good things start with a conversation
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-6xl leading-[1.02] tracking-tight">
              In it for doodles, quirky ideas,{" "}
              <span className="italic text-vermilion">and real product chats.</span>
            </h2>
            <p
              className={`mt-4 max-w-xl text-sm sm:text-base leading-relaxed ${
                dark ? "text-[#F4EFE6]/70" : "text-ink-muted"
              }`}
            >
              Hiring a Product / UI/UX Designer who cares about systems as much as
              personality? Or just want to swap playlists and rough sketches? Pick
              a slot or send a quick note.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={profile.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-3 text-sm font-semibold text-white transition-transform hover:bg-vermilion-deep active:scale-95"
            >
              <Calendar className="size-4" />
              <span>Book a 15-min call</span>
              <ArrowUpRight className="size-4" />
            </a>
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${
                dark
                  ? "border-white/20 text-[#F4EFE6] hover:border-white hover:bg-white/10"
                  : "border-ink/20 bg-[#FBF8F3] text-ink hover:border-ink hover:bg-ink hover:text-paper"
              }`}
            >
              <MessageSquare className="size-4" />
              <span>Send a note</span>
            </Link>
          </div>
        </div>

        {/* Bottom Navigation & Socials */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-55">
              Spaces
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-vermilion transition-colors">
                  Personal Space · Curious Mind
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-vermilion transition-colors">
                  Designer Space · Selected Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-vermilion transition-colors">
                  Contact & Availability
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-55">
              Selected Case Studies
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              <li>
                <Link to="/work/ledger" className="hover:text-vermilion transition-colors">
                  01 · Ledger (2026 Beta)
                </Link>
              </li>
              <li>
                <Link to="/work/helpi" className="hover:text-vermilion transition-colors">
                  02 · HELPI (Multi-Role UX)
                </Link>
              </li>
              <li>
                <Link to="/work/supertuff-menus" className="hover:text-vermilion transition-colors">
                  03 · SuperTuff Menus (Shopify)
                </Link>
              </li>
              <li>
                <Link to="/work/axlr8" className="hover:text-vermilion transition-colors">
                  04 · AXLR8 (Motorsport Concept)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-55">
              Elsewhere
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-vermilion transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest opacity-55">
                Field Note
              </p>
              <p className="mt-2 font-hand text-xl leading-snug text-vermilion">
                “{profile.mantra}”
              </p>
            </div>
            <p className="mt-6 font-mono text-[11px] opacity-55">
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
