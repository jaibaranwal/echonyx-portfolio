import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HoodedCharacter } from './HeroArtwork.jsx';
import { getPrimaryContactHref, siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section 06 — Final Split-Screen Call to Action ("LET'S BUILD THE WHOLE THING.").
 * Left: Cream streetscape | Right: Charcoal factory silhouette
 * Center: Split HoodedCharacter, FRONT [+] BACK pill, START A PROJECT CTA, and email pill.
 */
export default function ProjectCTA({ selectedMission = null }) {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const missionTitle = selectedMission?.title || '';
  const contactHref = getPrimaryContactHref(missionTitle);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top 76%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        });

        tl.from('.cta__eyebrow', { y: 16, opacity: 0, duration: 0.35 })
          .from('.cta__title-line', { y: 22, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.2')
          .from('.cta__plus-badge', { scale: 0.9, opacity: 0, duration: 0.35 }, '-=0.25')
          .from('.cta__character', { y: 22, scale: 0.94, opacity: 0, duration: 0.5 }, '-=0.25')
          .from('.cta__actions', { y: 14, opacity: 0, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.25');
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="cta" id="both-sides" ref={root} aria-labelledby="cta-title">
      <div className="cta__panel cta__panel--light" aria-hidden="true">
        {/* Left Cream Streetscape Silhouette */}
        <svg className="cta__scenery cta__scenery--front" viewBox="0 0 720 640" preserveAspectRatio="xMaxYMax slice">
          <circle cx="140" cy="140" r="36" fill="rgba(237, 33, 24, 0.14)" />
          <path
            d="M0 640 V410 H96 V320 H210 V410 H260 V260 H390 V410 H470 V340 H580 V640 Z"
            fill="rgba(16, 17, 20, 0.05)"
          />
          <rect x="0" y="592" width="720" height="48" fill="#DED8CC" />
          <line x1="0" y1="592" x2="720" y2="592" stroke="#101114" strokeWidth="3" />
        </svg>
      </div>

      <div className="cta__panel cta__panel--dark" aria-hidden="true">
        {/* Right Charcoal Factory Silhouette */}
        <svg className="cta__scenery cta__scenery--back" viewBox="0 0 720 640" preserveAspectRatio="xMinYMax slice">
          <path
            d="M120 640 V390 L220 330 V390 L320 330 V390 L420 330 V640 H540 V250 H586 V640 Z"
            fill="rgba(255, 178, 62, 0.06)"
          />
          <rect x="240" y="424" width="22" height="28" fill="rgba(255, 178, 62, 0.25)" />
          <rect x="340" y="424" width="22" height="28" fill="rgba(255, 178, 62, 0.25)" />
          <rect x="0" y="592" width="720" height="48" fill="#181C24" />
          <line x1="0" y1="592" x2="720" y2="592" stroke="#5A6374" strokeWidth="3" />
        </svg>
      </div>

      <div className="cta__seam" aria-hidden="true" />

      <div className="cta__content">
        <p className="cta__eyebrow">
          <span className="availability__dot" aria-hidden="true" />
          <span>
            {missionTitle ? `MISSION SELECTED · ${missionTitle}` : siteConfig.owner.availability}
          </span>
        </p>

        <h2 className="cta__title" id="cta-title">
          <span className="cta__title-line">
            <span className="cta__word-left">LET&apos;S</span>{' '}
            <span className="cta__word-right">BUILD</span>
          </span>
          <span className="cta__title-line cta__title-line--build">
            <span className="cta__word-left">THE</span> <em>WHOLE</em>{' '}
            <span className="cta__word-right">THING.</span>
          </span>
        </h2>

        <div className="cta__plus-badge" aria-label="Frontend plus Backend">
          <span className="cta__plus-side cta__plus-side--front">FRONT</span>
          <span className="cta__plus-mark" aria-hidden="true">+</span>
          <span className="cta__plus-side cta__plus-side--back">BACK</span>
        </div>

        <div className="cta__stage">
          <div className="cta__character" aria-hidden="true">
            <HoodedCharacter standalone />
          </div>

          <div className="cta__actions">
            <a className="cta__button" href={contactHref}>
              <span>{siteConfig.contact.ctaLabel}</span>
              <span className="cta__button-arrow" aria-hidden="true">→</span>
            </a>
            <a className="cta__email-pill" href={contactHref}>
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
