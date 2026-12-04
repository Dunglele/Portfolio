import { useState } from "react";
import { AnimatePresence } from "motion/react";

import { type FeaturedProject, type ResumeRoleId } from "./data/portfolio";
import { LiquidGlassFilters } from "./components/LiquidGlassFilters";
import { SkyBackdrop } from "./components/SkyBackdrop";
import { BrandLogo } from "./components/BrandLogo";
import { MagneticCursor } from "./components/MagneticCursor";
import { FloatingNav } from "./components/FloatingNav";
import { HeroAndImpact } from "./components/HeroAndImpact";
import { FeaturedWorkSection } from "./components/FeaturedWorkSection";
import { SideQuestsSection } from "./components/SideQuestsSection";
import { NotificationStackSection } from "./components/NotificationStackSection";
import { AboutContactSection } from "./components/AboutContactSection";
import { AtmosphericFooter } from "./components/AtmosphericFooter";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { ResumeModal } from "./components/ResumeModal";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [resumeRole, setResumeRole] = useState<ResumeRoleId | null>(null);

  const openResume = (role: ResumeRoleId = "ba") => {
    setResumeRole(role);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isOverlayOpen = Boolean(selectedProject || resumeRole);

  return (
    <div className="relative min-h-screen">
      {/* Hidden SVG Chromatic Aberration Liquid Glass Filters */}
      <LiquidGlassFilters />

      {/* Atmospheric 10-Stop Sky Progression + Starfield + 3-Layer Parallax Clouds */}
      <SkyBackdrop />

      {/* iPadOS Adaptive Magnetic Cursor + Figma Logo Bounding Box Easter Egg */}
      <MagneticCursor />

      {/* Top-Center Persistent Signature Brand Logo */}
      <header className="no-print pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center">
        <div className="pointer-events-auto">
          <BrandLogo ink="white" onClick={scrollToTop} />
        </div>
      </header>

      {/* Main Atmospheric Scroll Storytelling Flow */}
      <main className="no-print relative">
        <HeroAndImpact />
        <FeaturedWorkSection onSelectProject={setSelectedProject} />
        <SideQuestsSection />
        <NotificationStackSection onOpenResume={openResume} />
        <AboutContactSection onOpenResume={openResume} />
        <AtmosphericFooter onOpenResume={openResume} />
      </main>

      {/* Floating Bottom Refractive Liquid Glass Navigation Pill */}
      <FloatingNav hidden={isOverlayOpen} />

      {/* Multi-Theme Editorial Case Study Reader */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Role-Tailored Printable A4 Resume Modal */}
      <AnimatePresence>
        {resumeRole && (
          <ResumeModal
            key={resumeRole}
            initialRole={resumeRole}
            onClose={() => setResumeRole(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
