import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NEON_DRIFT_DEMO_URL, siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Renders honest conceptual/architectural window artwork when no live screenshot exists.
 */
function ConceptualPreview({ kind, title }) {
  switch (kind) {
    case 'cli':
      return (
        <div className="shop-window-schematic shop-window-schematic--dark">
          <div className="schematic-bar">
            <span />
            <span />
            <span />
            <small>jai-ai-os — cli</small>
          </div>
          <code>$ jai-os init --agent</code>
          <code className="is-amber">▸ roles + mcp synced</code>
          <code>$ jai-os run workflow</code>
          <span className="schematic-tag">CLI SCHEMATIC</span>
        </div>
      );
    case 'game':
      return (
        <div className="shop-window-schematic shop-window-schematic--dark">
          <svg viewBox="0 0 240 135" className="schematic-svg" aria-hidden="true">
            <path d="M0 105 H240" stroke="#FFB23E" strokeWidth="1.5" opacity="0.5" />
            <path d="M120 54 L20 130 M120 54 L220 130 M120 54 V130" stroke="#ED2118" strokeWidth="1.4" opacity="0.7" />
            <path d="M72 95 L96 76 H144 L168 95 Z" fill="#1D242E" stroke="#FFB23E" strokeWidth="1.8" />
            <circle cx="94" cy="96" r="7" fill="#ED2118" />
            <circle cx="146" cy="96" r="7" fill="#ED2118" />
          </svg>
          <span className="schematic-tag">3D PROTOTYPE</span>
        </div>
      );
    case 'commerce':
      return (
        <div className="shop-window-schematic shop-window-schematic--light">
          <div className="schematic-nav">AMAZON CLONE UI</div>
          <div className="schematic-grid">
            <span />
            <span />
            <span />
          </div>
          <div className="schematic-pill">CART · DEMO CHECKOUT</div>
        </div>
      );
    case 'analytics':
      return (
        <div className="shop-window-schematic shop-window-schematic--light">
          <svg viewBox="0 0 240 135" className="schematic-svg" aria-hidden="true">
            <line x1="26" y1="108" x2="216" y2="108" stroke="#101114" strokeWidth="1.5" />
            <rect x="40" y="66" width="24" height="42" fill="#101114" />
            <rect x="78" y="42" width="24" height="66" fill="#ED2118" />
            <rect x="116" y="54" width="24" height="54" fill="#101114" />
            <rect x="154" y="32" width="24" height="76" fill="#FFB23E" />
            <path d="M48 56 L90 34 L128 48 L166 24" fill="none" stroke="#ED2118" strokeWidth="2" />
          </svg>
          <span className="schematic-tag">SYNTHETIC DATA</span>
        </div>
      );
    case 'planned':
      return (
        <div className="shop-window-schematic shop-window-schematic--light">
          <div className="schematic-passport">
            <strong>LIFTO PLM</strong>
            <span>OCR INVOICE → QR PASSPORT</span>
            <small>PLANNED SYSTEM</small>
          </div>
        </div>
      );
    case 'signal':
    default:
      return (
        <div className="shop-window-schematic shop-window-schematic--dark">
          <svg viewBox="0 0 240 135" className="schematic-svg" aria-hidden="true">
            <circle cx="120" cy="68" r="42" fill="none" stroke="#FFB23E" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="120" cy="68" r="24" fill="none" stroke="#ED2118" strokeWidth="1.4" />
            <path d="M22 68 H68 L84 44 L102 88 L120 34 L138 92 L156 54 L172 68 H218" fill="none" stroke="#FFB23E" strokeWidth="1.8" />
          </svg>
          <span className="schematic-tag">{title} · ARCHITECTURE</span>
        </div>
      );
  }
}

/**
 * Section 02 — THE STREET (Selected Builds Horizontal Showcase).
 */
export default function StreetSection() {
  const root = useRef(null);
  const trackRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const section = root.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const getTravel = () => {
          const pad = Math.round(window.innerWidth * 0.06);
          return Math.max(0, track.scrollWidth - window.innerWidth + pad);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(window.innerHeight * 2.1, getTravel())}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          defaults: { ease: 'none' },
        });

        tl.to(track, { x: () => -getTravel(), duration: 1 }, 0)
          .to('.street__skyline', { x: () => -getTravel() * 0.28, duration: 1 }, 0)
          .to('.street__cloud--a', { x: -120, duration: 1 }, 0)
          .to('.street__cloud--b', { x: -210, duration: 1 }, 0)
          .to('.street__sun', { x: -64, duration: 1 }, 0);
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      className={`street ${prefersReducedMotion ? 'street--reduced' : ''}`.trim()}
      id="the-street"
      ref={root}
      aria-labelledby="street-title"
    >
      {/* Parallax Cream Sky & Skyline */}
      <div className="street__sky" aria-hidden="true">
        <div className="street__sun" />
        <svg className="street__cloud street__cloud--a" viewBox="0 0 180 64">
          <path
            d="M24 54 H154 C166 54 174 45 174 35 C174 26 166 19 156 19 C152 9 141 3 128 3 C115 3 104 10 99 20 C94 16 87 14 79 14 C64 14 52 24 49 38 C46 37 42 36 38 36 C25 36 16 44 16 54 Z"
            fill="rgba(228, 223, 213, 0.9)"
          />
        </svg>
        <svg className="street__cloud street__cloud--b" viewBox="0 0 150 56">
          <path
            d="M18 48 H132 C142 48 148 41 148 33 C148 25 141 19 132 19 C127 10 116 4 104 4 C91 4 80 11 75 21 C70 18 64 16 57 16 C43 16 32 25 30 37 C22 38 16 42 16 48 Z"
            fill="rgba(228, 223, 213, 0.72)"
          />
        </svg>
        <svg className="street__skyline" viewBox="0 0 2400 220" preserveAspectRatio="none">
          <path
            d="M0 220 V142 H90 V88 H165 V142 H210 V54 H305 V142 H370 V106 H455 V220
               M490 220 V74 H585 V124 H640 V44 H750 V220
               M790 220 V110 H875 V66 H980 V146 H1050 V94 H1145 V220
               M1195 220 V52 H1295 V128 H1355 V84 H1465 V220
               M1515 220 V114 H1605 V62 H1715 V136 H1785 V88 H1895 V220
               M1945 220 V70 H2055 V120 H2135 V48 H2260 V138 H2400 V220 Z"
            fill="rgba(16, 17, 20, 0.055)"
          />
        </svg>
      </div>

      {/* Editorial Header */}
      <div className="street__head">
        <p className="street__kicker">02 — THE STREET · SELECTED BUILDS</p>
        <h2 className="street__title" id="street-title">
          THE FRONT IS WHAT PEOPLE SEE.
        </h2>
        <p className="street__cue">— SCROLL SIDEWAYS</p>
      </div>

      {/* Horizontal Storefront Track */}
      <div className="street__viewport">
        <div className="street__track" ref={trackRef}>
          {siteConfig.projects.map((project, idx) => (
            <React.Fragment key={project.id}>
              <article className={`shop shop--${project.facade} shop--awning-${project.awning}`}>
                <button
                  type="button"
                  className="shop__trigger"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.name} (${project.status})`}
                >
                  <div className="shop__upper">
                    <span className={`shop__status shop__status--${project.statusTone}`}>
                      {project.status}
                    </span>
                    <span className="shop__cat">{project.category}</span>
                  </div>

                  <div className="shop__sign">
                    <span className="shop__num">{project.index}</span>
                    <strong className="shop__name">{project.shortTitle}</strong>
                  </div>

                  <div className="shop__awning" aria-hidden="true" />

                  <div className="shop__body">
                    <div className="shop__window">
                      {project.previewKind === 'image' && project.previewImage ? (
                        <img
                          className="shop__img"
                          src={project.previewImage}
                          alt={project.previewAlt}
                          loading="lazy"
                        />
                      ) : (
                        <ConceptualPreview kind={project.previewKind} title={project.shortTitle} />
                      )}
                      <span className="shop__view-badge" aria-hidden="true">
                        VIEW
                      </span>
                    </div>

                    <div className="shop__door" aria-hidden="true">
                      <span className="shop__door-leaf">
                        <i className="shop__door-knob" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>

              {idx < siteConfig.projects.length - 1 && (
                <div className="street__lamp" aria-hidden="true">
                  <span className="street__lamp-glow" />
                  <span className="street__lamp-post" />
                </div>
              )}
            </React.Fragment>
          ))}

          {/* End of Street Summary Card */}
          <div className="street__end-card">
            <span className="street__end-kicker">08 / 08 FEATURED BUILDS</span>
            <strong className="street__end-title">MORE ON GITHUB</strong>
            <p className="street__end-copy">
              Inspect full source repositories, architecture notes and active builds.
            </p>
            <a
              className="street__end-link"
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB.COM/JAIBARANWAL ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Sidewalk */}
      <div className="street__ground" aria-hidden="true" />

      {/* Project Details Drawer / Modal */}
      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="project-modal__top">
              <div className="project-modal__badges">
                <span className="project-modal__index">{activeProject.index}</span>
                <span className={`shop__status shop__status--${activeProject.statusTone}`}>
                  {activeProject.status}
                </span>
                <span className="project-modal__cat">{activeProject.category}</span>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>

            <h3 className="project-modal__title" id="project-modal-title">
              {activeProject.name}
            </h3>
            <p className="project-modal__tagline">{activeProject.tagline}</p>
            <p className="project-modal__desc">{activeProject.description}</p>

            {activeProject.plannedFeatures && (
              <div className="project-modal__block">
                <h4>PLANNED CAPABILITIES</h4>
                <ul className="project-modal__list">
                  {activeProject.plannedFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-modal__block">
              <h4>{activeProject.status === 'COMING SOON' ? 'PLANNED STACK' : 'TECH STACK'}</h4>
              <div className="project-modal__tags">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="project-modal__tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {activeProject.previewNote && (
              <p className="project-modal__note">{activeProject.previewNote}</p>
            )}

            <div className="project-modal__actions">
              {activeProject.liveUrl && (
                <a
                  className="project-modal__btn project-modal__btn--primary"
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{activeProject.primaryLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {activeProject.id === 'neon-drift' && !NEON_DRIFT_DEMO_URL && (
                <span className="project-modal__pending">DEPLOYMENT PENDING</span>
              )}

              {activeProject.repoUrl && (
                <a
                  className="project-modal__btn project-modal__btn--secondary"
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GITHUB REPOSITORY</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {!activeProject.liveUrl && !activeProject.repoUrl && (
                <span className="project-modal__pending">{activeProject.status}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
