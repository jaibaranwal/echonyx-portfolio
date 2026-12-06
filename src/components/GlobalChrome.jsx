import React, { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandMark from './BrandMark.jsx';
import { siteConfig } from '../config/siteConfig.js';

function getPinnedSectionTrigger(id) {
  return ScrollTrigger.getAll().find((t) => Boolean(t.vars?.pin) && t.trigger && t.trigger.id === id);
}

/**
 * Smoothly scrolls to a section ID, accounting for pinned GSAP ScrollTrigger spacers.
 */
export function scrollToSection(id) {
  if (typeof window === 'undefined') return;
  if (id === 'index' || id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const trigger = getPinnedSectionTrigger(id);
  if (trigger) {
    window.scrollTo({ top: trigger.start, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Shared post-hero navigation bar, top red progress indicator,
 * desktop chapter rail (01-06), skip shortcut, and mobile drawer.
 * Stays hidden while the protected opening HeroIntro owns the viewport.
 */
export default function GlobalChrome() {
  const [pastHero, setPastHero] = useState(false);
  const [activeChapter, setActiveChapter] = useState('index');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateChrome = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      const heroTrigger = getPinnedSectionTrigger('index');
      const heroEnd = heroTrigger ? heroTrigger.end : window.innerHeight * 3.1;
      setPastHero(y >= heroEnd - 48);

      // Determine active chapter from top-most visible section
      let current = 'index';
      for (const ch of siteConfig.chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45) {
          current = ch.id;
        }
      }
      setActiveChapter(current);
    };

    updateChrome();
    window.addEventListener('scroll', updateChrome, { passive: true });
    window.addEventListener('resize', updateChrome);
    return () => {
      window.removeEventListener('scroll', updateChrome);
      window.removeEventListener('resize', updateChrome);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  const hideRail = !pastHero || activeChapter === 'under-the-hood';
  const showSkipShortcut = pastHero && activeChapter !== 'both-sides' && scrollProgress < 0.9;
  const isLightBackdrop = activeChapter === 'the-street';
  const isSplitBackdrop = activeChapter === 'missions' || activeChapter === 'both-sides';

  return (
    <>
      {/* Post-hero global scroll progress bar */}
      <div
        className={`global-progress ${pastHero ? 'is-visible' : ''}`}
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Post-hero fixed header */}
      <header
        className={`global-header ${pastHero ? 'is-visible' : ''} ${isLightBackdrop ? 'is-light' : ''} ${isSplitBackdrop ? 'is-split' : ''}`}
        aria-label="Site navigation"
      >
        <BrandMark
          href="#index"
          className="global-header__brand"
          showTagline
        />

        <nav className="global-header__nav" aria-label="Primary">
          <a
            className={`global-nav-link ${activeChapter === 'index' ? 'is-active' : ''}`}
            href="#index"
            onClick={(e) => handleNavClick(e, 'index')}
          >
            INDEX
          </a>
          <a
            className={`global-nav-link ${activeChapter === 'the-street' || activeChapter === 'the-factory' ? 'is-active' : ''}`}
            href="#the-street"
            onClick={(e) => handleNavClick(e, 'the-street')}
          >
            WORK
          </a>
          <a
            className={`global-nav-link ${activeChapter === 'both-sides' ? 'is-active' : ''}`}
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            CONTACT
          </a>
          <span className="global-nav-sep" aria-hidden="true" />
          <div className="global-availability" title={siteConfig.owner.availability}>
            <span className="availability__dot" aria-hidden="true" />
            <span className="global-availability__text">{siteConfig.owner.availability}</span>
          </div>
        </nav>

        <button
          type="button"
          className={`global-burger ${menuOpen ? 'is-open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </header>

      {/* Desktop right-side chapter rail (01-06) */}
      <nav
        className={`chapter-rail ${hideRail ? 'is-hidden' : ''} ${isLightBackdrop ? 'is-light' : ''}`}
        aria-label="Chapters"
      >
        {siteConfig.chapters.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`chapter-rail__item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={(e) => handleNavClick(e, ch.id)}
            >
              <span className="chapter-rail__label">{ch.label}</span>
              <span className="chapter-rail__num">{ch.num}</span>
              <span className="chapter-rail__tick" aria-hidden="true" />
            </a>
          );
        })}
      </nav>

      {/* Skip-the-story shortcut */}
      <a
        href="#missions"
        className={`skip-story-pill ${showSkipShortcut ? 'is-visible' : ''} ${isLightBackdrop ? 'is-light' : ''}`}
        onClick={(e) => handleNavClick(e, 'missions')}
        aria-label="Skip story to missions"
      >
        <span className="skip-story-pill__text">CHOOSE MISSION</span>
        <span className="skip-story-pill__arrow" aria-hidden="true">›</span>
      </a>

      {/* Full-screen mobile navigation drawer */}
      <div
        id="site-menu"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__inner">
          <p className="mobile-drawer__kicker">NAVIGATION</p>
          <ul className="mobile-drawer__list">
            {siteConfig.chapters.map((ch) => (
              <li key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  className={`mobile-drawer__link ${activeChapter === ch.id ? 'is-active' : ''}`}
                  onClick={(e) => handleNavClick(e, ch.id)}
                >
                  <span className="mobile-drawer__num">{ch.num}</span>
                  <span>{ch.label}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="mobile-drawer__link"
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                <span className="mobile-drawer__num">07</span>
                <span>CONTACT</span>
              </a>
            </li>
          </ul>

          <div className="mobile-drawer__meta">
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
            <div className="mobile-drawer__socials">
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                GITHUB ↗
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                LINKEDIN ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
