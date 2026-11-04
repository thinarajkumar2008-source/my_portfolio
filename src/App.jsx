import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/Hero/HeroSection';
import { AboutSection } from './components/About/AboutSection';
import { SkillsSection } from './components/Skills/SkillsSection';
import { ProjectsSection } from './components/Projects/ProjectsSection';
import { EducationSection } from './components/Education/EducationSection';
import { GithubSection } from './components/Github/GithubSection';
import { ContactSection } from './components/Contact/ContactSection';
import { Footer } from './components/Footer/Footer';
import { CustomCursor } from './components/common/CustomCursor';
import { NoiseOverlay } from './components/common/NoiseOverlay';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#070B14] text-white overflow-hidden selection:bg-[#42E8D8] selection:text-[#070B14]">
      {/* Subtle Cinematic Film Grain Overlay */}
      <NoiseOverlay />

      {/* Smooth Magnetic Futuristic Cursor */}
      <CustomCursor />

      {/* Glassmorphism Floating Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        {/* 1. Hero Section: 3D Developer Workspace */}
        <HeroSection />

        {/* 2. About Me Section: Beyond the Code & Timeline */}
        <AboutSection />

        {/* 3. Technical Skills: 3D Tilt Cards & Filtering */}
        <SkillsSection />

        {/* 4. Projects Section: 6 Interactive 3D Projects */}
        <ProjectsSection />

        {/* 5. Education Section: KEC B.Tech IT Timeline */}
        <EducationSection />

        {/* 6. GitHub Section: Profile & Commit Visualizer */}
        <GithubSection />

        {/* 7. Contact Section: 3D Beacon Relay & Direct Mailer */}
        <ContactSection />
      </main>

      {/* Sleek Footer */}
      <Footer />
    </div>
  );
}
