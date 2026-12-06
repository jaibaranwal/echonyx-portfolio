import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import BrandMark from './BrandMark.jsx';
import FrontendScene from './FrontendScene.jsx';
import BackendScene from './BackendScene.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP);

/**
 * Section A — Split-Screen Landing Hero.
 * Left: Warm cream (#F1EEE6) / Frontend craft.
 * Right: Deep charcoal (#101114) / Backend engineering.
 */
export default function HeroIntro() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Independent terminal caret blink + status pulse
        gsap.to('.terminal-cursor', {
          opacity: 0,
          duration: 0.55,
          repeat: -1,
          yoyo: true,
          ease: 'steps(1)',
        });

        gsap.to('.server-led--pulse', {
          opacity: 0.35,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Subtle stepped typing reveal on final terminal output
        gsap.fromTo(
          '.terminal-typed-output',
          { opacity: 0.25 },
          {
            opacity: 1,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            repeatDelay: 1.2,
            ease: 'steps(4)',
          }
        );
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="hero" id="index" ref={root} aria-labelledby="hero-title">
      <div className="hero__split-panels">
        <div className="hero__panel hero__panel--light">
          <div className="hero__panel-content hero__panel-content--left">
            <h1 className="hero__panel-head hero__panel-head--left" id="hero-title">
              <span className="hero__line">EVERY</span>{' '}
              <span className="hero__line hero__line--red">PRODUCT</span>
              <span className="hero__rule hero__rule--left" aria-hidden="true" />
            </h1>
            <div className="hero__scene hero__scene--front">
              <FrontendScene />
            </div>
          </div>
        </div>

        <div className="hero__panel hero__panel--dark">
          <div className="hero__panel-content hero__panel-content--right">
            <h2 className="hero__panel-head hero__panel-head--right">
              <span className="hero__line">HAS TWO</span>{' '}
              <span className="hero__line hero__line--amber">SIDES...</span>
              <span className="hero__rule hero__rule--right" aria-hidden="true" />
            </h2>
            <div className="hero__scene hero__scene--back">
              <BackendScene />
            </div>
          </div>
        </div>
      </div>

      <header className="site-header">
        <BrandMark />
        <nav className="site-nav" aria-label="Primary">
          <a className="nav-link nav-link--active" href="#index">
            INDEX
          </a>
          <a className="nav-link" href="#contact">
            CONTACT
          </a>
          <span className="nav-sep" aria-hidden="true" />
          <div className="availability" title={siteConfig.owner.availability}>
            <span className="availability__dot" aria-hidden="true" />
            <span className="availability__text">{siteConfig.owner.availability}</span>
          </div>
        </nav>
      </header>

      <div className="hero__controls">
        <div className="vs-badge" aria-label="Frontend versus Backend">
          <span className="vs-badge__side vs-badge__side--front">FRONT</span>
          <span className="vs-badge__hex" aria-hidden="true">
            <svg viewBox="0 0 40 44">
              <polygon points="20,2 38,12 38,32 20,42 2,32 2,12" fill="#ED2118" />
            </svg>
            <span>VS</span>
          </span>
          <span className="vs-badge__side vs-badge__side--back">BACK</span>
        </div>

        <a className="hero__scroll-pill" href="#hood-reveal">
          <span>SCROLL DOWN</span>
          <span className="hero__scroll-arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
