import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { InteractiveSystemLab } from "@/components/InteractiveSystemLab";
import { DesignPillars } from "@/components/DesignPillars";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070809] text-[#f2f5f1] flex flex-col selection:bg-[#ff7235]/30 selection:text-white relative">
      {/* Studio Architectural Grid visible continuously across all homepage sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.058)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.058)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      {/* Subtle warm ambient depth gradient so the grid breathes vertically */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(255,114,53,0.05),transparent_68%),radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(255,114,53,0.035),transparent_70%)]"
      />

      <Navbar />

      <main className="flex-1 flex flex-col relative z-10">
        <Hero />
        <ProjectsShowcase />
        <InteractiveSystemLab />
        <DesignPillars />
        <ExperienceTimeline />
      </main>

      <Footer />
    </div>
  );
}
