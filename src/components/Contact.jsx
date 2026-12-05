import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandMark from './BrandMark.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
  const root = useRef(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from('.contact__eyebrow, .contact__title, .contact__button, .contact-footer', {
      y: 30,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 72%' },
    });
  }, { scope: root });

  return (
    <section className="contact" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="contact__dark" />
      <div className="contact__light" />
      <div className="contact__content">
        <p className="contact__eyebrow"><span className="availability__dot" /> THE NEXT BUILD STARTS HERE</p>
        <p className="contact__kicker">HAVE AN IDEA, A PROBLEM OR A BIG PLAN?</p>
        <h2 className="contact__title" id="contact-title">YOUR NEXT<br /><em>BUILD?</em></h2>
        <a className="contact__button" href="mailto:hello@echonyx.dev">
          <span>START A PROJECT</span><b aria-hidden="true">↗</b>
        </a>
        <p className="contact__note">GOOD IDEAS DESERVE TO BE BUILT.</p>
      </div>

      <footer className="contact-footer">
        <BrandMark />
        <div className="contact-footer__links">
          <a href="https://github.com/jaibaranwal" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://www.linkedin.com/in/jai-baranwal/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="mailto:hello@echonyx.dev">EMAIL ↗</a>
        </div>
        <span className="contact-footer__copy">© 2026 ECHONYX — JAI BARANWAL</span>
      </footer>
    </section>
  );
}
