import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HoodedCharacter } from './HeroArtwork.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section 04 — UNDER THE HOOD (Personal Profile & Dossier Card).
 * Reuses the split HoodedCharacter artwork on a spotlighted stage beside
 * Jai Baranwal's PLAYER 1 cream dossier card.
 */
export default function UnderTheHoodSection() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const hasCgpa = Boolean(siteConfig.education.cgpa && String(siteConfig.education.cgpa).trim());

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

        tl.from('.player__kicker, .player__title', { y: 24, opacity: 0, duration: 0.55, stagger: 0.08 })
          .from('.player__stage', { y: 26, opacity: 0, duration: 0.65 }, '-=0.3')
          .from('.player__card', { y: 30, opacity: 0, duration: 0.65 }, '-=0.45');
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="player" id="under-the-hood" ref={root} aria-labelledby="player-title">
      <div className="player__container">
        <div className="player__head">
          <p className="player__kicker">04 — UNDER THE HOOD</p>
          <h2 className="player__title" id="player-title">
            WHO IS <span className="player__title-amber">UNDER THE HOOD?</span>
          </h2>
        </div>

        <div className="player__grid">
          {/* Left Stage: Spotlight + Reused Split Hooded Character */}
          <div className="player__stage">
            <div className="player__light" aria-hidden="true" />
            <div className="player__reticle" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="player__figure">
              <HoodedCharacter standalone />
            </div>
          </div>

          {/* Right Dossier Card: PLAYER 1 */}
          <article className="player__card" aria-label="Developer profile dossier">
            <div className="player__card-stripe" aria-hidden="true" />

            <div className="player__card-top">
              <span className="player__badge">PLAYER 1</span>
              <span className="player__status">
                <i className="availability__dot" aria-hidden="true" />
                {siteConfig.owner.availability}
              </span>
            </div>

            <div className="player__identity">
              <h3 className="player__name">{siteConfig.owner.name}</h3>
              <p className="player__role">{siteConfig.owner.roleLine}</p>
              <p className="player__location">{siteConfig.owner.location}</p>
            </div>

            <div className="player__bio">
              {siteConfig.owner.about.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="player__edu">
              <div className="player__edu-row">
                <span className="player__edu-label">EDUCATION</span>
                <strong>{siteConfig.education.degree}</strong>
                <span>
                  {siteConfig.education.institution} · {siteConfig.education.period}
                </span>
                {hasCgpa && <span className="player__cgpa">CGPA: {siteConfig.education.cgpa}</span>}
              </div>
              <div className="player__edu-row">
                <span className="player__edu-label">CAMPUS COMMUNITY</span>
                <strong>{siteConfig.community.designation}</strong>
              </div>
            </div>

            <dl className="player__stats">
              <div className="player__stat">
                <dt>FEATURED BUILDS</dt>
                <dd>08</dd>
              </div>
              <div className="player__stat">
                <dt>DEGREE</dt>
                <dd>{siteConfig.education.shortDegree}</dd>
              </div>
              <div className="player__stat">
                <dt>COMMUNITY</dt>
                <dd>{siteConfig.community.organization}</dd>
              </div>
              <div className="player__stat">
                <dt>BASE</dt>
                <dd>{siteConfig.owner.base}</dd>
              </div>
            </dl>

            <div className="player__meter-wrap" aria-label="Frontend and Backend discipline balance">
              <span className="player__meter-side">FRONT</span>
              <div className="player__meter">
                <span className="player__meter-hex" aria-hidden="true" />
              </div>
              <span className="player__meter-side player__meter-side--back">BACK</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
