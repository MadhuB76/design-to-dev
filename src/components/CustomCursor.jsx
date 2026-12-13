import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Warm terracotta & cream custom cursor follower matching the reel's palette.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target?.closest?.("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") || "" : "");
    };

    const onDown = () => setPressed(true);
    const onUp = () => {
      setPressed(false);
      setLabel("");
    };
    const onScroll = () => setLabel("");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
          label
            ? "px-3 py-1 bg-espresso text-cream shadow-lg scale-100 border border-cream/20"
            : pressed
              ? "size-5 border-2 border-terracotta bg-terracotta/25 scale-90"
              : "size-6 border border-espresso/30 bg-terracotta/10"
        }`}
      >
        {label ? (
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest whitespace-nowrap">
            {label}
          </span>
        ) : (
          <span className="size-1.5 rounded-full bg-terracotta" />
        )}
      </div>
    </motion.div>
  );
}
