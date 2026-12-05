import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import BrandMark from './BrandMark.jsx';
import HeroArtwork from './HeroArtwork.jsx';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.hero__panel', { scaleY: 0.94, transformOrigin: 'top', duration: 0.8, stagger: 0.08 })
      .from('.site-header > *', { y: -18, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.48')
      .from('.hero__eyebrow, .hero__title-line', { y: 35, opacity: 0, duration: 0.65, stagger: 0.12 }, '-=0.38')
      .from('.hero-art', { y: 45, scale: 0.94, opacity: 0, duration: 0.9, ease: 'back.out(1.25)' }, '-=0.28')
      .from('.identity-strip', { y: 18, opacity: 0, duration: 0.45 }, '-=0.38');

    gsap.to('.hero-art', {
      y: -7,
      duration: 3.6,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    gsap.to('.terminal-cursor', { opacity: 0, duration: 0.55, repeat: -1, yoyo: true, ease: 'steps(1)' });
  }, { scope: root });

  return (
    <section className="hero" id="index" ref={root} aria-labelledby="hero-title">
      <div className="hero__panel hero__panel--light" />
      <div className="hero__panel hero__panel--dark" />
      <header className="site-header">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-link nav-link--active" href="#index">INDEX</a>
          <a className="nav-link" href="#contact">CONTACT</a>
        </nav>
        <div className="availability"><span className="availability__dot" /> AVAILABLE FOR SELECT BUILDS</div>
        <a className="mobile-menu" href="#contact" aria-label="Jump to contact"><span /><span /></a>
      </header>

      <div className="hero__heading">
        <p className="hero__eyebrow">DEVELOPER / PRODUCT BUILDER <span>— INDIA</span></p>
        <h1 id="hero-title">
          <span className="hero__title-line hero__title-line--light">I BUILD</span>
          <span className="hero__title-line hero__title-line--dark"><em>BOTH</em> SIDES.</span>
        </h1>
        <p className="hero__subline"><span>01 — FRONTEND</span><span>02 — BACKEND</span></p>
      </div>

      <div className="hero__art-wrap" aria-hidden="true">
        <HeroArtwork />
      </div>

      <div className="hero__labels" aria-hidden="true">
        <span className="hero__label hero__label--front">THE INTERFACE</span>
        <span className="hero__label hero__label--back">THE ENGINE</span>
      </div>

      <div className="identity-strip">
        <span>JAI BARANWAL</span><i />
        <span>DEVELOPER</span><i />
        <span>AI ENTHUSIAST</span><i />
        <span>PRODUCT BUILDER</span>
      </div>
      <a className="hero__scroll" href="#contact"><span>SCROLL TO CONNECT</span><b>↓</b></a>
    </section>
  );
}
