import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import BrandMark from './BrandMark.jsx';
import FrontendScene from './FrontendScene.jsx';
import BackendScene from './BackendScene.jsx';
import { HoodedCharacter } from './HeroArtwork.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

/**
 * Section A — Pinned Scroll-Controlled Split-Screen Landing Hero.
 * Left: Warm cream (#F1EEE6) / Frontend craft.
 * Right: Deep charcoal (#101114) / Backend engineering.
 * Center: Dark radial-glow stage revealed as panels part.
 */
export default function HeroIntro() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPortraitView, setIsPortraitView] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(max-aspect-ratio: 1/1)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)');
    const onChange = (event) => setIsPortraitView(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)',
          isPortrait: '(max-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isPortrait } = context.conditions;
          const panelShift = isPortrait ? 100 : 62;

          // Hide right-side wireframe strokes initially using DrawSVGPlugin (no round-cap pinpricks)
          gsap.set('.char-stroke-draw', { drawSVG: '0%' });

          // Initial hidden states for center character, sequential captions, identity strip, and closing heads
          gsap.set('.hero__character-wrap', { xPercent: -50, yPercent: 105 });
          gsap.set('.hero__cap-inner--pick', { yPercent: 115, opacity: 0 });
          gsap.set('.hero__cap-inner--hood', { yPercent: 115, opacity: 0 });
          gsap.set('.hero__cap-rule', { scaleX: 0, opacity: 0 });
          gsap.set('.hero__identity', {
            xPercent: -50,
            clipPath: 'inset(0 100% 0 0)',
            opacity: 0,
          });
          gsap.set('.hero__panel-head--close', { y: 18, opacity: 0 });

          // Independent idle terminal loops (decoupled from scroll)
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

          // Master pinned scroll timeline (normalized 0.00 -> 1.00)
          const master = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${Math.round(window.innerHeight * 3.2)}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
            defaults: { ease: 'none' },
          });

          // Ensure timeline spans 0.00 -> 1.00 full scroll range
          master.to({}, { duration: 1 }, 0);

          // Top red scroll progress line
          master.to('.hero-progress', { scaleX: 1, duration: 1, ease: 'none' }, 0);

          // 0.02 - 0.18: Opening UI and titles exit cleanly
          master
            .to('.hero__scroll-pill', { y: 16, opacity: 0, duration: 0.06, ease: 'power1.in' }, 0.02)
            .to('.site-header', { yPercent: -110, opacity: 0, duration: 0.1, ease: 'power2.in' }, 0.03)
            .to('.vs-badge', { scale: 0.84, opacity: 0, duration: 0.09, ease: 'power2.in' }, 0.06)
            .to('.hero__panel-head--open', { y: -24, opacity: 0, duration: 0.09, ease: 'power2.in' }, 0.09);

          // 0.18 - 0.42: Frontend & Backend panels part in opposite directions
          master
            .to('.hero__panel--light', { xPercent: -panelShift, duration: 0.24, ease: 'power2.inOut' }, 0.18)
            .to('.hero__panel--dark', { xPercent: panelShift, duration: 0.24, ease: 'power2.inOut' }, 0.18);

          // 0.24 - 0.46: Hooded character rises from below viewport into the center seam
          master.to(
            '.hero__character-wrap',
            { yPercent: 0, duration: 0.22, ease: 'power2.out' },
            0.24
          );

          // 0.38 - 0.54: Caption 1 enters from below through clip mask, holds, exits upward
          master
            .to('.hero__cap-inner--pick', { yPercent: 0, opacity: 1, duration: 0.05, ease: 'power2.out' }, 0.38)
            .to('.hero__cap-rule', { scaleX: 1, opacity: 1, duration: 0.05, ease: 'power2.out' }, 0.38)
            .to('.hero__cap-inner--pick', { yPercent: -115, opacity: 0, duration: 0.04, ease: 'power2.in' }, 0.50);

          // 0.40 - 0.70: Progressive amber wireframe draw on right half of character
          master
            .to('.char-draw-ticks', { drawSVG: '100%', duration: 0.09, stagger: 0.004 }, 0.40)
            .to('.char-draw-face', { drawSVG: '100%', duration: 0.11 }, 0.43)
            .to('.char-draw-eye', { drawSVG: '100%', duration: 0.08 }, 0.45)
            .to('.char-draw-scanlines', { drawSVG: '100%', duration: 0.18, stagger: 0.005 }, 0.46)
            .to('.char-draw-hood', { drawSVG: '100%', duration: 0.13, stagger: 0.02 }, 0.50)
            .to('.char-draw-bridge', { drawSVG: '100%', duration: 0.05 }, 0.54)
            .to('.char-draw-shoulder', { drawSVG: '100%', duration: 0.12 }, 0.55)
            .to('.char-draw-ribs', { drawSVG: '100%', duration: 0.10, stagger: 0.02 }, 0.58)
            .to('.char-draw-drawstring', { drawSVG: '100%', duration: 0.09, stagger: 0.02 }, 0.60)
            .to('.char-draw-emblem', { drawSVG: '100%', duration: 0.08, stagger: 0.015 }, 0.61)
            .to('.char-draw-tech', { drawSVG: '100%', duration: 0.06 }, 0.64);

          // 0.55 - 0.73: Caption 2 enters into the same slot, holds, exits upward
          master
            .to('.hero__cap-inner--hood', { yPercent: 0, opacity: 1, duration: 0.05, ease: 'power2.out' }, 0.55)
            .to('.hero__cap-inner--hood', { yPercent: -115, opacity: 0, duration: 0.04, ease: 'power2.in' }, 0.69)
            .to('.hero__cap-rule', { scaleX: 0, opacity: 0, duration: 0.04, ease: 'power2.in' }, 0.69);

          // 0.59 - 0.73: Identity strip reveals left-to-right across lower torso and persists
          master
            .to('.hero__identity', { opacity: 1, duration: 0.02 }, 0.59)
            .to(
              '.hero__identity',
              { clipPath: 'inset(0 0% 0 0)', duration: 0.13, ease: 'power1.out' },
              0.59
            );

          // 0.74 - 0.90: Split panels return inward around completed character & identity strip
          master
            .to('.hero__panel--light', { xPercent: 0, duration: 0.16, ease: 'power2.inOut' }, 0.74)
            .to('.hero__panel--dark', { xPercent: 0, duration: 0.16, ease: 'power2.inOut' }, 0.74);

          // 0.84 - 0.95: Final split headline ("HE BUILDS / BOTH SIDES.") and header return
          master
            .to('.hero__panel-head--close', { y: 0, opacity: 1, duration: 0.08, ease: 'power2.out' }, 0.84)
            .to('.site-header', { yPercent: 0, opacity: 1, duration: 0.07, ease: 'power2.out' }, 0.88);
        }
      );

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  const handleScrollDown = () => {
    const target = Math.round(window.innerHeight * 0.9);
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section
      className={`hero ${prefersReducedMotion ? 'hero--reduced' : ''}`.trim()}
      id="index"
      ref={root}
      aria-labelledby="hero-title"
    >
      {/* Layer 0: Dark center stage backdrop (revealed as panels separate) */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__dots" />
      </div>

      {/* Layer 1: Independent Left & Right Split Panels */}
      <div className="hero__split-panels">
        <div className="hero__panel hero__panel--light">
          <div className="hero__panel-content hero__panel-content--left">
            <div className="hero__head-slot">
              <h1
                className="hero__panel-head hero__panel-head--open hero__panel-head--left"
                id={prefersReducedMotion ? undefined : 'hero-title'}
              >
                <span className="hero__line">EVERY</span>{' '}
                <span className="hero__line hero__line--red">PRODUCT</span>
                <span className="hero__rule hero__rule--left" aria-hidden="true" />
              </h1>
              <p
                className="hero__panel-head hero__panel-head--close hero__panel-head--left"
                id={prefersReducedMotion ? 'hero-title' : undefined}
              >
                <span className="hero__line">HE BUILDS</span>
                <span className="hero__rule hero__rule--left" aria-hidden="true" />
              </p>
            </div>
            <div className="hero__scene hero__scene--front">
              <FrontendScene preserveAspectRatio={isPortraitView ? 'xMaxYMid slice' : 'xMaxYMid meet'} />
            </div>
          </div>
        </div>

        <div className="hero__panel hero__panel--dark">
          <div className="hero__panel-content hero__panel-content--right">
            <div className="hero__head-slot">
              <h2 className="hero__panel-head hero__panel-head--open hero__panel-head--right">
                <span className="hero__line">HAS TWO</span>{' '}
                <span className="hero__line hero__line--amber">SIDES...</span>
                <span className="hero__rule hero__rule--right" aria-hidden="true" />
              </h2>
              <p className="hero__panel-head hero__panel-head--close hero__panel-head--right">
                <span className="hero__line hero__line--amber">BOTH</span>{' '}
                <span className="hero__line">SIDES.</span>
                <span className="hero__rule hero__rule--right" aria-hidden="true" />
              </p>
            </div>
            <div className="hero__scene hero__scene--back">
              <BackendScene preserveAspectRatio={isPortraitView ? 'xMinYMid slice' : 'xMinYMid meet'} />
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Central Stage Container (Character, Sequential Captions, Identity Strip) */}
      <div className="hero__center-stage">
        <div className="hero__captions" aria-live="polite">
          <div className="hero__cap-slot">
            <div className="hero__cap-mask">
              <h2 className="hero__cap-inner hero__cap-inner--pick">
                MOST DEVELOPERS <span className="hero__cap-amber">PICK A SIDE.</span>
              </h2>
            </div>
            <div className="hero__cap-mask">
              <h2 className="hero__cap-inner hero__cap-inner--hood">
                THIS ONE PULLED UP <span className="hero__cap-amber">HIS HOOD.</span>
              </h2>
            </div>
          </div>
          <div className="hero__cap-rule" aria-hidden="true" />
        </div>

        <div className="hero__character-wrap">
          <HoodedCharacter standalone revealable />
        </div>

        <div className="hero__identity" aria-label="Developer identity">
          <span>{siteConfig.owner.name}</span>
          {siteConfig.owner.roles.map((role) => (
            <React.Fragment key={role}>
              <span className="hero__identity-dot" aria-hidden="true">·</span>
              <span>{role}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Layer 3: Top Progress Bar, Header, and Initial Seam Controls */}
      <div className="hero-progress" aria-hidden="true" />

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

        <button className="hero__scroll-pill" type="button" onClick={handleScrollDown}>
          <span>SCROLL DOWN</span>
          <span className="hero__scroll-arrow" aria-hidden="true">↓</span>
        </button>
      </div>
    </section>
  );
}
