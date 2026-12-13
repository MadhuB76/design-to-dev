import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import CustomCursor from "./components/CustomCursor";
import SiteHeader from "./components/SiteHeader";
import WanderingLadybug from "./components/WanderingLadybug";
import PersonalHome from "./pages/PersonalHome";

// Lazy-load secondary pages so the homepage initial JS bundle stays lean & fast
const DesignerSpace = lazy(() => import("./pages/DesignerSpace"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

function PageFallback() {
  return (
    <div className="flex min-h-[65dvh] items-center justify-center reel-cream-paper text-espresso">
      <span className="font-sketch text-2xl font-bold tracking-wide text-espresso/60">
        Loading…
      </span>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <CustomCursor />
        <SiteHeader />
        <div className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<PersonalHome />} />
              <Route path="/projects" element={<DesignerSpace />} />
              <Route path="/projects/:id" element={<CaseStudyPage />} />
              <Route path="/work" element={<Navigate to="/projects" replace />} />
              <Route path="/work/:id" element={<CaseStudyPage />} />
              <Route path="/experience" element={<Navigate to="/" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
        <WanderingLadybug />
      </div>
    </Router>
  );
}
