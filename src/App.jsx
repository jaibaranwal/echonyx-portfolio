import React from 'react';
import HeroIntro from './components/HeroIntro.jsx';
import HoodReveal from './components/HoodReveal.jsx';
import ProjectCTA from './components/ProjectCTA.jsx';
import ContactFooter from './components/ContactFooter.jsx';

export default function App() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#hero-title">
        Skip to content
      </a>
      <main>
        <HeroIntro />
        <HoodReveal />
        <ProjectCTA />
      </main>
      <ContactFooter />
    </div>
  );
}
