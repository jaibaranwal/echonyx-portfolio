import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HoodedCharacter } from './HeroArtwork.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section B — Scroll-Scrubbed Hood Reveal.
 * Scrolling down progressively draws the right-side amber wireframe and reveals
 * the horizontal identity strip over the lower torso; scrolling up reverses it.
 */
export default function HoodReveal() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const strokePaths = gsap.utils.toArray('.char-stroke-draw');
        strokePaths.forEach((path) => {
          if (typeof path.getTotalLength === 'function') {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top 78%',
            end: 'center 52%',
            scrub: 0.55,
          },
          defaults: { ease: 'none' },
        });

        tl.from('.hood-reveal__eyebrow', { y: 14, opacity: 0.25, duration: 0.14 }, 0)
          .from('.hood-reveal__line', { y: 20, opacity: 0.25, duration: 0.18, stagger: 0.08 }, 0.04)
          .from('.hood-reveal__figure', { scale: 0.94, opacity: 0.65, duration: 0.22 }, 0.06)
          // 1. Technical tick marks extend from center seam
          .to('.char-draw-ticks', { strokeDashoffset: 0, duration: 0.16, stagger: 0.02 }, 0.16)
          // 2. Outer hood arc & inner face outline draw
          .to('.char-draw-hood', { strokeDashoffset: 0, duration: 0.24, stagger: 0.04 }, 0.28)
          .to('.char-draw-face', { strokeDashoffset: 0, duration: 0.2, stagger: 0.03 }, 0.34)
          // 3. Eye outline & shoulder geometry draw
          .to('.char-draw-eye', { strokeDashoffset: 0, duration: 0.14 }, 0.46)
          .to('.char-draw-shoulder', { strokeDashoffset: 0, duration: 0.24, stagger: 0.03 }, 0.48)
          // 4. Drawstrings & outer aura reticle draw
          .to('.char-draw-drawstring', { strokeDashoffset: 0, duration: 0.18, stagger: 0.03 }, 0.64)
          .to('.char-draw-aura', { strokeDashoffset: 0, duration: 0.22, stagger: 0.02 }, 0.68)
          // 5. Horizontal identity strip overlaps lower character torso near completion
          .from(
            '.hood-reveal__identity',
            { scaleX: 0.88, y: 12, opacity: 0, transformOrigin: 'center center', duration: 0.18 },
            0.78
          )
          .from('.hood-reveal__sides span', { y: 10, opacity: 0, duration: 0.14, stagger: 0.05 }, 0.84);
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="hood-reveal" id="hood-reveal" ref={root} aria-labelledby="hood-reveal-title">
      <div className="hood-reveal__inner">
        <p className="hood-reveal__eyebrow">THE FULL-STACK MINDSET</p>
        <h2 className="hood-reveal__title" id="hood-reveal-title">
          <span className="hood-reveal__line">MOST DEVELOPERS PICK A SIDE.</span>
          <span className="hood-reveal__line">
            THIS ONE <em>PULLED UP HIS HOOD.</em>
          </span>
        </h2>

        <div className="hood-reveal__stage">
          <div className="hood-reveal__figure">
            <HoodedCharacter standalone showAura />
          </div>

          <div className="hood-reveal__identity" aria-label="Developer identity">
            <span>{siteConfig.owner.name}</span>
            {siteConfig.owner.roles.map((role) => (
              <React.Fragment key={role}>
                <span className="hood-reveal__identity-dot" aria-hidden="true">·</span>
                <span>{role}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="hood-reveal__sides" aria-label="Disciplines">
          <span className="hood-reveal__pill hood-reveal__pill--front">
            <i aria-hidden="true" />
            INTERFACE &amp; MOTION
          </span>
          <span className="hood-reveal__pill hood-reveal__pill--back">
            <i aria-hidden="true" />
            SYSTEMS &amp; ARCHITECTURE
          </span>
        </div>
      </div>
    </section>
  );
}
