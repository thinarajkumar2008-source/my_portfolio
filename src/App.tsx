import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LoadingScreen } from './components/common/LoadingScreen';
import { CustomCursor } from './components/common/CustomCursor';
import { MouseSpotlight } from './components/common/MouseSpotlight';
import { ScrollProgress } from './components/common/ScrollProgress';
import { FloatingNavbar } from './components/Navbar/FloatingNavbar';
import { HeroSection } from './components/Hero/HeroSection';
import { AboutSection } from './components/About/AboutSection';
import { SkillsSection } from './components/Skills/SkillsSection';
import { ProjectsSection } from './components/Projects/ProjectsSection';
import { EducationSection } from './components/Education/EducationSection';
import { ExploringSection } from './components/Exploring/ExploringSection';
import { DeveloperTerminal } from './components/Terminal/DeveloperTerminal';
import { ContactSection } from './components/Contact/ContactSection';
import { Footer } from './components/Footer/Footer';

const AdminDashboard = lazy(() => import('./components/Admin/AdminDashboard'));

export function App(): React.ReactElement {
  const [loaded, setLoaded] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.pathname === '/admin'
  );

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(window.location.pathname === '/admin');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#0F2238] font-mono-code text-xs uppercase tracking-widest text-[#C9A24D]">
            Loading Admin Console...
          </div>
        }
      >
        <AdminDashboard />
      </Suspense>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0F2238] text-white overflow-x-hidden">
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

        <ScrollProgress />
        <MouseSpotlight />
        <CustomCursor />
        <FloatingNavbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ExploringSection />
          <DeveloperTerminal />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
