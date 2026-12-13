import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Send,
} from "lucide-react";
import { profile } from "../data/archiveData";
import absoluteCinemaSvg from "../assets/Absolute Cinema.svg";
import HumanFooterConnect from "../components/home/HumanFooterConnect";

// Preserved from Madhu's existing EmailJS setup
const EMAILJS_PUBLIC_KEY = "4redalHgblELDY_nR";
const EMAILJS_SERVICE_ID = "service_t0xrbf8";
const EMAILJS_CLIENT_TEMPLATE = "template_w70y9cl";
const EMAILJS_OWNER_TEMPLATE = "template_p99kj59";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    mail: "",
    phone: "",
    story: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "sending", text: "" });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_OWNER_TEMPLATE,
        {
          story: formData.story,
          name: formData.name,
          mail: formData.mail,
          phone: formData.phone,
        },
        EMAILJS_PUBLIC_KEY,
      );

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CLIENT_TEMPLATE,
        {
          name: formData.name,
          mail: formData.mail,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setStatus({
        type: "success",
        text: "Note sent! You'll also get a quick confirmation in your inbox.",
      });
      setFormData({ name: "", mail: "", phone: "", story: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Couldn't send via the form right now — feel free to book a slot on my calendar or DM me on LinkedIn!",
      });
    }
  };

  return (
      <div className="reel-cream-paper min-h-screen text-espresso">
      <main className="mx-auto max-w-6xl px-6 sm:px-10 pt-10 sm:pt-14 pb-20">
        <div className="flex items-center justify-between border-b border-espresso/12 pb-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-espresso-muted">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back Home</span>
          </Link>
          <span>Contact</span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Channels & Fast Call Booking */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <span className="font-hand text-2xl text-vermilion">
                good things start with a conversation ↘
              </span>
              <h1 className="mt-2 font-serif text-5xl sm:text-6xl leading-[0.98] tracking-tight text-ink">
                Every great project starts with a story.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Whether you’re hiring for a Product / UI/UX role, building a
                tricky workflow from scratch, or just want to geek out over
                brutalism and lemon tea — I reply fast.
              </p>

              {/* Fastest Path: Direct Calendar Booking */}
              <div className="mt-7 rounded-2xl border border-ink/15 bg-[#171513] p-6 text-[#F4EFE6] shadow-clipping">
                <span className="font-mono text-[10px] uppercase tracking-widest text-vermilion-coral">
                  Fastest Way · 0 Back-and-Forth
                </span>
                <p className="mt-2 font-serif text-3xl leading-tight">
                  Pick a time. I’ll meet you there.
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F4EFE6]/70">
                  15 or 30 minutes on Google Meet — portfolio walkthroughs,
                  freelance scoping, or casual design chats.
                </p>
                <a
                  href={profile.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-deep transition-colors"
                >
                  <Calendar className="size-4" />
                  <span>Schedule a call</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>

              {/* Direct Social Links */}
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-ink/12 bg-[#FBF8F3] px-4 py-3 text-sm font-semibold text-ink hover:border-vermilion hover:text-vermilion transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-4 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-4 pt-4">
              <img
                src={absoluteCinemaSvg}
                alt="Absolute Cinema doodle"
                width="140"
                height="90"
                className="w-28 h-auto opacity-85"
              />
              <p className="font-hand text-xl text-ink-muted">
                “Curious by nature. Thoughtful by design.”
              </p>
            </div>
          </div>

          {/* Right: Simple Direct Note Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ink/15 bg-[#FBF8F3] p-6 sm:p-8 shadow-clipping space-y-6"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-vermilion">
                  Send a Direct Note
                </span>
                <h2 className="mt-1 font-serif text-3xl text-ink">
                  Tell me what you’re building (or thinking about)
                </h2>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alex from Studio X"
                  className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-vermilion focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="mail"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={formData.mail}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 ..."
                    className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-vermilion focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-story"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5"
                >
                  The Story / Idea / Role
                </label>
                <textarea
                  id="contact-story"
                  name="story"
                  rows={5}
                  required
                  value={formData.story}
                  onChange={handleChange}
                  placeholder="What are we solving together? Links, timelines, or rough thoughts are all welcome."
                  className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-vermilion focus:outline-none resize-y"
                />
              </div>

              {status.text && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-emerald-600/30 bg-emerald-50 text-emerald-900"
                      : "border-vermilion/40 bg-vermilion/10 text-vermilion-deep"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status.type === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-vermilion disabled:opacity-50"
                >
                  <Send className="size-4" />
                  <span>
                    {status.type === "sending" ? "Sending note..." : "Send note"}
                  </span>
                </button>
                <span className="font-sans text-[11px] text-ink-muted">
                  Replies within 24h
                </span>
              </div>
            </form>
          </div>
        </div>
      </main>

      <HumanFooterConnect />
    </div>
  );
}
