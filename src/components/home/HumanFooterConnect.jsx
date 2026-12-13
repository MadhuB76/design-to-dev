import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Calendar, CheckCircle2, Send } from "lucide-react";
import madhuDoodleWave from "../../assets/stickers/madhu-doodle-wave.png";
import { profile } from "../../data/archiveData";

const EMAILJS_PUBLIC_KEY = "4redalHgblELDY_nR";
const EMAILJS_SERVICE_ID = "service_t0xrbf8";
const EMAILJS_CLIENT_TEMPLATE = "template_w70y9cl";
const EMAILJS_OWNER_TEMPLATE = "template_p99kj59";

/**
 * Awwwards-Inspired Human Connection Footer
 * - Warm espresso & terracotta palette
 * - Features Madhu's stylized waving doodle character holding his lemon tea mug,
 *   magnetic 15-min call button, clean social links, and an intuitive tactile
 *   "Studio Postcard to Hyderabad" that live-signs your name in cursive as you type
 *   and stamps a terracotta postmark when sent!
 */
export default function HumanFooterConnect() {
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: "",
    mail: "",
    story: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [stamped, setStamped] = useState(false);

  const handleMagneticMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setMagOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const resetMagnetic = () => setMagOffset({ x: 0, y: 0 });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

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
          phone: "",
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
      setStamped(true);
      setStatus({
        type: "success",
        text: "Postcard stamped & delivered! Check your inbox for confirmation.",
      });
      setFormData({ name: "", mail: "", story: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Couldn't send postcard right now — grab a 15-min slot on my calendar!",
      });
    }
  };

  return (
    <footer
      id="connect"
      className="madhu-dark-canvas relative text-cream pt-20 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Top Terracotta Hairline + Final Director Line Destination */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* =================================================================
              LEFT: WAVING DOODLE CHARACTER + MAGNETIC CALL CTA + SOCIALS
             ================================================================= */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-4">
              <motion.img
                whileHover={{ rotate: -4, scale: 1.05 }}
                src={madhuDoodleWave}
                alt="Madhu doodle character waving with a mug of lemon tea"
                loading="lazy"
                className="w-24 sm:w-28 h-auto object-contain select-none"
                draggable={false}
              />
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/40 bg-terracotta/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-terracotta-soft">
                  <span className="size-2 rounded-full bg-terracotta animate-pulse" />
                  Open to roles & select builds
                </span>
                <p className="mt-2 font-hand text-2xl text-cream/85">
                  “Always up for product puzzles & good tea.”
                </p>
              </div>
            </div>

            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.02]">
              Good things start
              <span className="block font-serif italic font-normal text-terracotta mt-1">
                with a conversation.
              </span>
            </h2>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-cream/60">
              Bring a messy product problem, a team opening, or an unfinished
              idea. Pick a time directly on my calendar — or drop a quick
              postcard right beside this.
            </p>

            {/* Magnetic Call CTA */}
            <div className="pt-1">
              <motion.a
                href={profile.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={resetMagnetic}
                animate={{ x: magOffset.x, y: magOffset.y }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                data-cursor="15-MIN MEET"
                className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-7 py-4 text-sm font-bold text-white shadow-lg hover:bg-terracotta-deep transition-colors"
              >
                <Calendar className="size-4" />
                <span>Schedule a 15-min Call</span>
                <ArrowUpRight className="size-4" />
              </motion.a>
            </div>

            {/* Clean Editorial Social Row */}
            <div className="pt-4 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-cream/10">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-cream/65 hover:text-terracotta transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* =================================================================
              RIGHT: TACTILE INTERACTIVE STUDIO POSTCARD TO HYDERABAD
             ================================================================= */}
          <div className="lg:col-span-6">
            <motion.form
              onSubmit={handleSubmit}
              whileHover={{ rotate: 0 }}
              initial={{ rotate: 0.8 }}
              className="relative rounded-2xl border-2 border-cream/15 bg-cream-card p-6 sm:p-8 text-espresso shadow-[0_26px_60px_rgba(0,0,0,0.45)]"
            >
              {/* Animated Terracotta Rubber Postmark Stamp After Sending! */}
              {stamped && (
                <motion.div
                  initial={{ scale: 1.8, opacity: 0, rotate: -18 }}
                  animate={{ scale: 1, opacity: 1, rotate: -12 }}
                  className="pointer-events-none absolute right-6 top-20 z-20 rounded-full border-2 border-dashed border-terracotta px-4 py-2 font-mono text-[10px] font-extrabold uppercase tracking-widest text-terracotta bg-cream-card/90"
                >
                  ★ Stamped & Sent · HYD ★
                </motion.div>
              )}

              {/* Postcard Top Header + Illustrated Postage Stamp */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-espresso/15">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta font-bold">
                    Studio Postcard · Direct Inbox
                  </span>
                  <h3 className="mt-1 font-serif italic text-2xl sm:text-3xl text-espresso">
                    To: Madhu Bavireddy — Hyderabad, IN
                  </h3>
                </div>

                {/* Perforated Postage Stamp Badge */}
                <div
                  aria-hidden="true"
                  className="shrink-0 flex flex-col items-center justify-center border-2 border-dashed border-terracotta/70 bg-terracotta/10 px-3 py-2 text-center select-none"
                >
                  <span className="font-mono text-[9px] font-bold uppercase text-terracotta">
                    AIR MAIL
                  </span>
                  <span className="font-sketch text-lg font-bold text-espresso leading-none mt-0.5">
                    2026
                  </span>
                </div>
              </div>

              {/* Intuitive Postcard Fields */}
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pc-name"
                      className="block font-mono text-[10px] uppercase tracking-wider text-espresso-muted mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="pc-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex"
                      className="w-full border-b border-espresso/25 bg-transparent py-2 text-sm font-medium text-espresso placeholder:text-espresso/35 focus:border-terracotta focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pc-email"
                      className="block font-mono text-[10px] uppercase tracking-wider text-espresso-muted mb-1"
                    >
                      Reply Email
                    </label>
                    <input
                      id="pc-email"
                      name="mail"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={formData.mail}
                      onChange={handleChange}
                      placeholder="alex@studio.com"
                      className="w-full border-b border-espresso/25 bg-transparent py-2 text-sm font-medium text-espresso placeholder:text-espresso/35 focus:border-terracotta focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pc-story"
                    className="block font-mono text-[10px] uppercase tracking-wider text-espresso-muted mb-1"
                  >
                    Your Note
                  </label>
                  <textarea
                    id="pc-story"
                    name="story"
                    rows={3}
                    required
                    value={formData.story}
                    onChange={handleChange}
                    placeholder="Write a quick note — roles, projects, or curious ideas..."
                    className="postcard-lines w-full rounded-lg border border-espresso/15 bg-cream/60 px-3.5 py-2 text-sm leading-[32px] text-espresso placeholder:text-espresso/35 focus:border-terracotta focus:outline-none resize-y"
                  />
                </div>
              </div>

              {status.text && (
                <p
                  role="status"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-terracotta"
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="size-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </p>
              )}

              {/* Live Handwritten Signature Preview + Stamp & Send Button */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-espresso/12">
                <div className="font-hand text-2xl text-espresso-muted">
                  {formData.name.trim() ? (
                    <span>
                      Signed,{" "}
                      <strong className="text-terracotta font-normal">
                        {formData.name}
                      </strong>
                    </span>
                  ) : (
                    <span>Signed, your name appears here ✎</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status.type === "sending"}
                  data-cursor="STAMP & SEND"
                  className="editorial-btn inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-cream disabled:opacity-50"
                >
                  <Send className="size-3.5" />
                  <span>
                    {status.type === "sending"
                      ? "Stamping..."
                      : "Stamp & Send"}
                  </span>
                </button>
              </div>
            </motion.form>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 pt-6 border-t border-cream/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-cream/40">
          <span>© 2026 {profile.name} · DESIGNING SENSE FROM CURIOUS CHAOS.</span>
          <span>HYDERABAD, INDIA · CRAFTED WITH HUMAN TOUCH</span>
        </div>
      </div>
    </footer>
  );
}
