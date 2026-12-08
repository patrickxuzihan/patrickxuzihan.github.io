import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ProjectItem } from './data/portfolio';
import { HolidayContext } from './context/HolidayContext';
import { HexMatrixBackground } from './components/HexMatrixBackground';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { HolidaySceneCard } from './components/HolidayElements';
import { Navbar } from './components/Navbar';
import { VibeMotionHero } from './components/VibeMotionHero';
import { ResearchSection } from './components/ResearchSection';
import { ProjectsBentoSection } from './components/ProjectsBentoSection';
import { MarketPulseSection } from './components/MarketPulseSection';
import { ExperienceSkillsBento } from './components/ExperienceSkillsBento';
import { LifestyleContactBento } from './components/LifestyleContactBento';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [holidayEnabled, setHolidayEnabled] = useState<boolean>(true);

  return (
    <HolidayContext.Provider value={holidayEnabled}>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
        {/* Interactive Daylight Hexadecimal Register Canvas */}
        <HexMatrixBackground />
        {holidayEnabled && <SnowfallOverlay />}

        <div className="relative z-10">
          <Navbar
            holidayEnabled={holidayEnabled}
            onToggleHoliday={() => setHolidayEnabled((prev) => !prev)}
          />

          <main>
            <VibeMotionHero holidayEnabled={holidayEnabled} />
            <ResearchSection />
            <ProjectsBentoSection onSelectProject={setSelectedProject} />
            <MarketPulseSection />
            <ExperienceSkillsBento />
            <LifestyleContactBento holidayEnabled={holidayEnabled} />
            {holidayEnabled && <HolidaySceneCard />}
          </main>

          <Footer />
        </div>

        <DetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        </div>
      </MotionConfig>
    </HolidayContext.Provider>
  );
}

export default App;
