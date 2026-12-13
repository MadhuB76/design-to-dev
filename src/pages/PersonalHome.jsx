import React, { useEffect } from "react";
import GoldenHero from "../components/home/GoldenHero";
import DirectorTimeline from "../components/home/DirectorTimeline";
import MadhuProductsSection from "../components/home/MadhuProductsSection";
import HumanPersonalBento from "../components/home/HumanPersonalBento";
import HumanFooterConnect from "../components/home/HumanFooterConnect";

/**
 * Madhu Bavireddy — Homepage
 * 1. GoldenHero: Singular Golden-Ratio (1 : 1.618) display text + stylized 2D doodle character of Madhu
 * 2. DirectorTimeline: Horizontal scroll timeline guided by a self-drawing line that exits into Selected Work
 * 3. MadhuProductsSection: `madhuux.vercel.app/projects` editorial header + Golden-Ratio multi-tile grid
 * 4. HumanPersonalBento: Awwwards-style tactile human bento (fanned hobbies, live sketchpad canvas, vinyl synth, IST desk clock)
 * 5. HumanFooterConnect: Waving doodle character, magnetic call CTA, and live-signed Studio Postcard
 */
export default function PersonalHome() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen w-full">
      <GoldenHero />
      <DirectorTimeline />
      <MadhuProductsSection />
      <HumanPersonalBento />
      <HumanFooterConnect />
    </main>
  );
}
