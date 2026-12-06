import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ROLLER_COUNT = 22;

/**
 * Section 03 — THE FACTORY (Technical Capabilities Conveyor & Hydraulic Press).
 * Crates enter as dashed amber blueprints on the right, pass beneath the central
 * hydraulic press, and stamp into cream capability cards on the left.
 * Fully scroll-scrubbed and reversible.
 */
export default function FactorySection() {
  const root = useRef(null);
  const trackRef = useRef(null);
  const pistonRef = useRef(null);
  const counterRef = useRef(null);
  const crateRefs = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = root.current;
      const track = trackRef.current;
      if (!section || !track) return undefined;

      const totalCaps = siteConfig.capabilities.length;

      if (prefersReducedMotion) {
        crateRefs.current.forEach((el) => {
          if (el) el.classList.add('is-done');
        });
        if (counterRef.current) {
          counterRef.current.textContent = `0${totalCaps} / 0${totalCaps} SHIPPED`;
        }
        return undefined;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let travelMax = 0;
        let pressX = window.innerWidth * 0.5;
        let crateThresholds = [];

        const measure = () => {
          pressX = window.innerWidth * 0.5;
          const trackLeft = track.offsetLeft;
          crateThresholds = crateRefs.current.map((el) => {
            if (!el) return Infinity;
            return trackLeft + el.offsetLeft + el.offsetWidth * 0.5;
          });
          const lastCenter = crateThresholds[crateThresholds.length - 1];
          const minRightTravel = Math.max(0, track.scrollWidth - window.innerWidth + Math.round(window.innerWidth * 0.08));
          const stampAllTravel =
            Number.isFinite(lastCenter) ? Math.max(0, lastCenter - pressX + Math.max(110, Math.round(window.innerWidth * 0.14))) : minRightTravel;
          travelMax = Math.max(minRightTravel, stampAllTravel);
        };

        measure();

        const syncAtProgress = (progress) => {
          const travel = travelMax * progress;
          gsap.set(track, { x: -travel });
          gsap.set('.factory__wall', { x: -travel * 0.28 });
          gsap.set('.factory__roller-dial', { rotation: -progress * 1440 });
          gsap.set('.factory__gear', { rotation: -progress * 720 });

          let doneCount = 0;
          let closestDist = Infinity;

          crateThresholds.forEach((baseCenter, idx) => {
            const el = crateRefs.current[idx];
            if (!el) return;
            const currentCenter = baseCenter - travel;
            const isStamped = currentCenter <= pressX;
            el.classList.toggle('is-done', isStamped);
            if (isStamped && idx < totalCaps) {
              doneCount += 1;
            }
            const dist = Math.abs(currentCenter - pressX);
            if (dist < closestDist) closestDist = dist;
          });

          // Pulse hydraulic piston down whenever a crate passes under the press
          const activeZone = Math.max(80, window.innerWidth * 0.08);
          const pressRatio = Math.max(0, 1 - closestDist / activeZone);
          if (pistonRef.current) {
            gsap.set(pistonRef.current, { y: pressRatio * 20 });
          }

          if (counterRef.current) {
            const formatted = String(doneCount).padStart(2, '0');
            const totalFormatted = String(totalCaps).padStart(2, '0');
            counterRef.current.textContent = `${formatted} / ${totalFormatted} SHIPPED`;
          }
        };

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * 2.3, travelMax)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(track, { x: 0 });
          },
          onRefresh: (self) => {
            measure();
            syncAtProgress(self.progress);
          },
          onUpdate: (self) => {
            syncAtProgress(self.progress);
          },
        });

        syncAtProgress(st.progress);
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      className={`factory ${prefersReducedMotion ? 'factory--reduced' : ''}`.trim()}
      id="the-factory"
      ref={root}
      aria-labelledby="factory-title"
    >
      {/* Industrial Warehouse Wall SVG (Parallax) */}
      <svg
        className="factory__wall"
        viewBox="0 0 2400 720"
        preserveAspectRatio="xMinYMid slice"
        aria-hidden="true"
      >
        <g fill="#161B23">
          {/* Warehouse shelf bays */}
          {[140, 620, 1100, 1580, 2060].map((x, idx) => (
            <g key={x} transform={`translate(${x}, 210)`}>
              <rect x="0" y="0" width="240" height="330" fill="none" stroke="#1E2530" strokeWidth="4" />
              <line x1="80" y1="0" x2="80" y2="330" stroke="#1E2530" strokeWidth="3" />
              <line x1="160" y1="0" x2="160" y2="330" stroke="#1E2530" strokeWidth="3" />
              {[82, 164, 246].map((y) => (
                <line key={y} x1="0" y1={y} x2="240" y2={y} stroke="#1E2530" strokeWidth="3" />
              ))}
              <rect x="14" y="20" width="52" height="54" fill="#6E4E23" opacity="0.55" />
              <rect
                x="174"
                y={idx % 2 === 0 ? '102' : '184'}
                width="52"
                height="54"
                fill="#6E4E23"
                opacity="0.45"
              />
            </g>
          ))}
          {/* Vertical steel columns */}
          {[60, 480, 920, 1380, 1840, 2280].map((x) => (
            <rect key={x} x={x} y="0" width="12" height="720" fill="#171C24" />
          ))}
        </g>
      </svg>

      {/* Section Header */}
      <div className="factory__head">
        <p className="factory__kicker">03 — THE FACTORY · TECHNICAL CAPABILITIES</p>
        <h2 className="factory__title" id="factory-title">
          BEHIND THE SHOPS, A FACTORY.
        </h2>
        <p className="factory__cue">— SCROLL SIDEWAYS</p>
      </div>

      {/* Overhead Mechanical Rail & Hydraulic Stamping Press */}
      <div className="factory__rail" aria-hidden="true" />

      <div className="factory__press">
        <div className="factory__press-head">
          <span className="factory__bolt" />
          <span className="factory__bolt" />
          <div className="factory__lights">
            <span />
            <span className="is-active" />
            <span />
          </div>
        </div>
        <div className="factory__piston-wrap" ref={pistonRef}>
          <div className="factory__piston" />
          <div className="factory__platen" />
        </div>
        <a
          className="factory__plate"
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>ECHONYX ENGINE · GITHUB</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Central Gear & Vertical Divider Curtain */}
      <svg className="factory__gear" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="34" fill="none" stroke="#242C38" strokeWidth="14" strokeDasharray="12 8" />
        <circle cx="60" cy="60" r="18" fill="#181E27" stroke="#2B3444" strokeWidth="4" />
      </svg>

      <div className="factory__curtain" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Horizontal Conveyor Track */}
      <div className="factory__viewport">
        <div className="factory__track" ref={trackRef}>
          {siteConfig.capabilities.map((cap, idx) => (
            <React.Fragment key={cap.id}>
              <article
                className={`crate ${cap.flagship ? 'crate--flagship' : ''}`.trim()}
                ref={(el) => {
                  crateRefs.current[idx] = el;
                }}
              >
                {/* Raw Unstamped Wireframe State */}
                <div className="crate__raw" aria-hidden="true">
                  <span className="crate__raw-code">&lt;/&gt;</span>
                  <span className="crate__raw-label">
                    {cap.index} · {cap.category}
                  </span>
                </div>

                {/* Stamped Cream Capability Card */}
                <div className="crate__done">
                  <div className="crate__tape" aria-hidden="true" />
                  <div className="crate__meta-top">
                    <span className="crate__owner">
                      {cap.index} · {cap.subtitle}
                    </span>
                    <span className="crate__stamp">{cap.stamp}</span>
                  </div>
                  <h3 className="crate__title">{cap.category}</h3>
                  <p className="crate__desc">{cap.description}</p>
                  <div className="crate__tags">
                    {cap.stack.map((item) => (
                      <span key={item} className="crate__tag">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="crate__foot">
                    <span>PROOF: {cap.proof}</span>
                  </div>
                </div>
              </article>

              {idx < siteConfig.capabilities.length - 1 && (
                <span className="crate__spacer-dot" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}

          {/* Final Open-Source Summary Crate */}
          <article
            className="crate crate--summary"
            ref={(el) => {
              crateRefs.current[siteConfig.capabilities.length] = el;
            }}
          >
            <div className="crate__raw" aria-hidden="true">
              <span className="crate__raw-code">GIT</span>
              <span className="crate__raw-label">OPEN SOURCE</span>
            </div>
            <div className="crate__done crate__done--summary">
              <div className="crate__tape" aria-hidden="true" />
              <span className="crate__owner">06 / 06 CAPABILITIES</span>
              <h3 className="crate__title">ON GITHUB</h3>
              <p className="crate__desc">
                Explore source repositories across full-stack, AI tooling, GIS and interactive builds.
              </p>
              <a
                className="crate__github-link"
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                VIEW GITHUB ↗
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* Bottom Conveyor Belt, Rollers & Counter */}
      <div className="factory__belt" aria-hidden="true">
        <div className="factory__rollers">
          {Array.from({ length: ROLLER_COUNT }).map((_, i) => (
            <span key={i} className="factory__roller">
              <i className="factory__roller-dial" />
            </span>
          ))}
        </div>
        <div className="factory__hazard" />
      </div>

      <div className="factory__counter" ref={counterRef} aria-live="polite">
        00 / 06 SHIPPED
      </div>
    </section>
  );
}
