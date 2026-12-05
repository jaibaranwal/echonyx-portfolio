import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import BrandMark from './BrandMark.jsx';
import HeroArtwork from './HeroArtwork.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP);

/**
 * Section A — Opening Split-Screen Hero.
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
        const drawPaths = gsap.utils.toArray('.hero-draw-line');
        drawPaths.forEach((path) => {
          if (typeof path.getTotalLength === 'function') {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          }
        });

        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          // 1. Cream and charcoal panels establish the split composition
          .from('.hero__panel--light', { xPercent: -6, opacity: 0.4, duration: 0.65 }, 0)
          .from('.hero__panel--dark', { xPercent: 6, opacity: 0.4, duration: 0.65 }, 0)
          .from('.hero__seam', { scaleY: 0, transformOrigin: 'top', duration: 0.6 }, 0.1)
          // 2. Logo and navigation reveal
          .from('.site-header > *', { y: -14, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.2)
          // 3. Left and right headings animate into position
          .from('.hero__head--left .hero__line', { x: -24, opacity: 0, duration: 0.55, stagger: 0.1 }, 0.35)
          .from('.hero__head--right .hero__line', { x: 24, opacity: 0, duration: 0.55, stagger: 0.1 }, 0.35)
          // 4. Browser mockup enters from the left
          .from('.art-browser, .art-phone', { x: -32, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.55)
          // 5. Terminal/server elements enter from the right
          .from('.art-terminal, .art-server', { x: 32, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.55)
          // 6. Character emerges around the middle
          .from('.art-person', { scale: 0.9, y: 18, opacity: 0, transformOrigin: 'center center', duration: 0.65, ease: 'back.out(1.2)' }, 0.72)
          // 7. SVG line connections draw
          .to('.hero-draw-line', { strokeDashoffset: 0, duration: 0.65, stagger: 0.08, ease: 'power2.inOut' }, 0.95)
          .from('.hero-node', { scale: 0, opacity: 0, transformOrigin: 'center center', duration: 0.3, stagger: 0.06 }, 1.15)
          // 8. FRONT vs BACK indicator appears
          .from('.vs-badge', { y: 14, opacity: 0, duration: 0.45 }, 1.2)
          // 9. SCROLL DOWN CTA appears
          .from('.hero__scroll-pill', { y: 14, opacity: 0, duration: 0.45 }, 1.32)
          // 10. Bottom identity strip reveals
          .from('.identity-strip', { y: 16, opacity: 0, duration: 0.45 }, 1.42);

        // Subtle terminal cursor blink
        gsap.to('.terminal-cursor', {
          opacity: 0,
          duration: 0.55,
          repeat: -1,
          yoyo: true,
          ease: 'steps(1)',
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="hero" id="index" ref={root} aria-labelledby="hero-title">
      <div className="hero__panel hero__panel--light" aria-hidden="true" />
      <div className="hero__panel hero__panel--dark" aria-hidden="true" />
      <div className="hero__seam" aria-hidden="true" />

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

      <div className="hero__inner">
        <h1 className="hero__headline" id="hero-title">
          <span className="hero__head hero__head--left">
            <span className="hero__kicker">01 — FRONTEND</span>
            <span className="hero__line">EVERY</span>
            <span className="hero__line hero__line--red">PRODUCT</span>
          </span>
          <span className="hero__head hero__head--right">
            <span className="hero__kicker">02 — BACKEND</span>
            <span className="hero__line">HAS TWO</span>
            <span className="hero__line hero__line--amber">SIDES...</span>
          </span>
        </h1>

        <div className="hero__art-wrap">
          <HeroArtwork />
        </div>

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
      </div>

      <div className="identity-strip" aria-label="Role summary">
        <span>{siteConfig.owner.name}</span>
        {siteConfig.owner.roles.map((role) => (
          <React.Fragment key={role}>
            <span className="identity-strip__dot" aria-hidden="true">·</span>
            <span>{role}</span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
