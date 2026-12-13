import React, { useCallback, useMemo, useState } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import CustomCursor from "./components/CustomCursor";
import SiteHeader from "./components/SiteHeader";
import WanderingLadybug from "./components/WanderingLadybug";
import ShuffleModal from "./components/ShuffleModal";
import PersonalHome from "./pages/PersonalHome";
import DesignerSpace from "./pages/DesignerSpace";
import CaseStudyPage from "./pages/CaseStudyPage";
import ContactPage from "./pages/ContactPage";
import {
  noticesItems,
  randomThoughts,
  readingCorner,
  sketchbookItems,
  vinylTracks,
} from "./data/archiveData";
import { projects } from "./data/projects";

export default function App() {
  const [shuffleOpen, setShuffleOpen] = useState(false);
  const [shuffleItem, setShuffleItem] = useState(null);

  const shufflePool = useMemo(
    () => [
      ...sketchbookItems.map((s) => ({
        id: s.id,
        collection: "The Sketchbook",
        title: s.title,
        image: s.image,
        bg: s.bg,
        isSvg: s.isSvg,
        body: `${s.medium} · ${s.year}`,
        handNote: s.note,
        to: "/#personal-hobbies",
        ctaLabel: "See My Hobbies",
      })),
      ...randomThoughts.map((t) => ({
        id: t.id,
        collection: "Random Thoughts",
        title: t.title,
        body: t.expanded,
        handNote: `${t.code} · ${t.date}`,
        to: "/#timeline",
        ctaLabel: "Explore Timeline",
      })),
      ...vinylTracks.map((tr) => ({
        id: tr.id,
        collection: "Soundtrack",
        title: `${tr.title} — ${tr.artist}`,
        body: `${tr.album} · ${tr.bpm} · ${tr.duration}`,
        handNote: tr.moodNote,
        to: "/#personal-hobbies",
        ctaLabel: "Visit Personal Space",
      })),
      ...noticesItems.map((n) => ({
        id: n.id,
        collection: "Things I Notice",
        title: n.title,
        image: n.image,
        isSvg: n.isSvg,
        body: n.caption,
        handNote: `${n.code} · ${n.location}`,
        to: "/",
        ctaLabel: "Back to Top",
      })),
      ...readingCorner.map((b) => ({
        id: b.id,
        collection: "Reading Queue",
        title: `${b.title} — ${b.author}`,
        body: `“${b.quote}”`,
        handNote: b.marginNote,
        to: "/#personal-hobbies",
        ctaLabel: "Visit Personal Space",
      })),
      ...projects.map((p) => ({
        id: p.id,
        collection: "Selected Work",
        title: `${p.title} — ${p.tagline}`,
        image: p.image,
        body: p.whyItsHere,
        handNote: `${p.narrativeAngle} · ${p.status}`,
        to: `/work/${p.id}`,
        ctaLabel: "Open Case Study",
      })),
    ],
    [],
  );

  const pickRandomArtifact = useCallback(() => {
    setShuffleItem((prev) => {
      const candidates = shufflePool.filter((x) => x.id !== prev?.id);
      const list = candidates.length > 0 ? candidates : shufflePool;
      return list[Math.floor(Math.random() * list.length)];
    });
    setShuffleOpen(true);
  }, [shufflePool]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <CustomCursor />
        <SiteHeader onShuffle={pickRandomArtifact} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<PersonalHome />} />
            <Route path="/work" element={<DesignerSpace />} />
            <Route path="/work/:id" element={<CaseStudyPage />} />
            <Route path="/projects" element={<DesignerSpace />} />
            <Route path="/projects/:id" element={<CaseStudyPage />} />
            <Route path="/experience" element={<DesignerSpace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <WanderingLadybug />
        <ShuffleModal
          item={shuffleItem}
          open={shuffleOpen}
          onClose={() => setShuffleOpen(false)}
          onShuffleAgain={pickRandomArtifact}
        />
      </div>
    </Router>
  );
}
