import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HoodedCharacter } from './HeroArtwork.jsx';
import { getPrimaryContactHref, siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section C — Final Split-Screen Call to Action.
 * Left: Warm cream (#F1EEE6) | Right: Deep charcoal (#101114)
 * Features the central hooded character with FRONT [+] BACK badge
 * and START A PROJECT button overlaid on the torso.
 */
export default function ProjectCTA() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const contactHref = getPrimaryContactHref();
  const isExternal = contactHref.startsWith('http');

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
          .from('.cta__button', { y: 14, scale: 0.95, opacity: 0, duration: 0.4, ease: 'back.out(1.25)' }, '-=0.3');
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="cta" id="contact" ref={root} aria-labelledby="cta-title">
      <div className="cta__panel cta__panel--light" aria-hidden="true" />
      <div className="cta__panel cta__panel--dark" aria-hidden="true" />
      <div className="cta__seam" aria-hidden="true" />

      <div className="cta__content">
        <p className="cta__eyebrow">
          <span className="availability__dot" aria-hidden="true" />
          <span>{siteConfig.owner.availability}</span>
        </p>

        <h2 className="cta__title" id="cta-title">
          <span className="cta__title-line cta__title-line--split">YOUR NEXT</span>
          <span className="cta__title-line cta__title-line--build">
            <em>BUILD?</em>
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

          <a
            className="cta__button"
            href={contactHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            <span>{siteConfig.contact.ctaLabel}</span>
            <span className="cta__button-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
