import React, { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlobalChrome from './components/GlobalChrome.jsx';
import HeroIntro from './components/HeroIntro.jsx';
import StreetSection from './components/StreetSection.jsx';
import FactorySection from './components/FactorySection.jsx';
import UnderTheHoodSection from './components/UnderTheHoodSection.jsx';
import MissionSelector from './components/MissionSelector.jsx';
import ProjectCTA from './components/ProjectCTA.jsx';
import ContactFooter from './components/ContactFooter.jsx';

export default function App() {
  const [selectedMission, setSelectedMission] = useState(null);

  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts?.ready) return undefined;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <a className="skip-link" href="#hero-title">
        Skip to content
      </a>
      <GlobalChrome />
      <main>
        <HeroIntro />
        <StreetSection />
        <FactorySection />
        <UnderTheHoodSection />
        <MissionSelector onChooseMission={setSelectedMission} />
        <ProjectCTA selectedMission={selectedMission} />
      </main>
      <ContactFooter selectedMission={selectedMission} />
    </div>
  );
}
