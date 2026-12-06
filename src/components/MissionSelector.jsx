import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../config/siteConfig.js';
import { scrollToSection } from './GlobalChrome.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/**
 * Section 05 — CHOOSE YOUR MISSION (Interactive 50/50 Split Selector).
 * Left cream panel: 4 selectable mission rows.
 * Right charcoal panel: dynamic mission details, loadout tags, related builds, and CTA.
 */
export default function MissionSelector({ onChooseMission }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const detailRef = useRef(null);
  const buttonRefs = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  const activeMission = siteConfig.missions[activeIndex] || siteConfig.missions[0];
  const relatedProjects = activeMission.relatedIds
    .map((id) => siteConfig.projects.find((p) => p.id === id))
    .filter(Boolean);

  useEffect(() => {
    if (prefersReducedMotion || !detailRef.current) return;
    gsap.fromTo(
      detailRef.current,
      { y: 12, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [activeIndex, prefersReducedMotion]);

  const handleKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % siteConfig.missions.length;
    } else if (event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + siteConfig.missions.length) % siteConfig.missions.length;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      buttonRefs.current[nextIdx]?.focus();
    }
  };

  const handleChoose = () => {
    if (onChooseMission) {
      onChooseMission(activeMission);
    }
    scrollToSection('both-sides');
  };

  return (
    <section className="board" id="missions" aria-labelledby="missions-title">
      {/* Left Cream Panel: Selectable Mission List */}
      <div className="board__half board__half--front">
        <div className="board__left-inner">
          <p className="board__kicker">05 — MISSIONS</p>
          <h2 className="board__heading" id="missions-title">
            CHOOSE YOUR <span className="board__heading-red">MISSION.</span>
          </h2>
          <p className="board__helper">
            Four kinds of builds. Pick one to inspect the stack, shipped work and prefill your project inquiry.
          </p>

          <div className="board__list" role="group" aria-label="Available missions">
            {siteConfig.missions.map((mission, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={mission.id}
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  className={`board__item ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="board__number">{mission.index}</span>
                  <span className="board__item-title">{mission.title}</span>
                  <span className="board__arrow" aria-hidden="true">
                    ›
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Charcoal Panel: Dynamic Mission Details */}
      <div className="board__half board__half--back">
        <div className="board__screen" aria-live="polite">
          <div className="board__screen-inner" ref={detailRef}>
            <div className="board__selected-row">
              <span className="board__hex" aria-hidden="true">
                <svg viewBox="0 0 40 44">
                  <polygon points="20,2 38,12 38,32 20,42 2,32 2,12" fill="#ED2118" />
                </svg>
                <span>{activeMission.index}</span>
              </span>
              <span className="board__selected-label">MISSION SELECTED</span>
            </div>

            <h3 className="board__title">{activeMission.title}</h3>
            <p className="board__desc">{activeMission.description}</p>

            <div className="board__subblock">
              <span className="board__sublabel">LOADOUT</span>
              <div className="board__tags">
                {activeMission.loadout.map((tech) => (
                  <span key={tech} className="board__tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="board__subblock">
              <span className="board__sublabel">RELATED BUILDS</span>
              <div className="board__shops">
                {relatedProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href="#the-street"
                    className="board__shop-card"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('the-street');
                    }}
                  >
                    <span className="board__shop-num">{proj.index}</span>
                    <strong className="board__shop-name">{proj.shortTitle}</strong>
                    <small className="board__shop-status">{proj.status}</small>
                  </a>
                ))}

                {activeMission.extraBuild && (
                  <a
                    href={activeMission.extraBuild.href}
                    className="board__shop-card"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('index');
                    }}
                  >
                    <span className="board__shop-num">00</span>
                    <strong className="board__shop-name">{activeMission.extraBuild.name}</strong>
                    <small className="board__shop-status">{activeMission.extraBuild.category}</small>
                  </a>
                )}
              </div>
            </div>

            <button type="button" className="board__cta" onClick={handleChoose}>
              <span>{activeMission.ctaLabel}</span>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
