import React from 'react';
import HeroIntro from './components/HeroIntro.jsx';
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
        <ProjectCTA />
      </main>
      <ContactFooter />
    </div>
  );
}
