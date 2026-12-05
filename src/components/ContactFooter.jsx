import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandMark from './BrandMark.jsx';
import { getPrimaryContactHref, siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section D — Warm-Cream Contact Footer with bridging contact pill.
 */
export default function ContactFooter() {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const configuredEmail = siteConfig.contact.email?.trim();
  const bridgeHref = configuredEmail ? `mailto:${configuredEmail}` : getPrimaryContactHref();
  const bridgeLabel = configuredEmail || 'CONNECT ON LINKEDIN ↗';
  const bridgeExternal = !configuredEmail && bridgeHref.startsWith('http');

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer__bridge, .footer__col, .footer__bottom', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 90%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [prefersReducedMotion] }
  );

  return (
    <footer className="site-footer" ref={root} aria-label="Contact and footer">
      <div className="footer__bridge-wrap">
        <a
          className="footer__bridge"
          href={bridgeHref}
          target={bridgeExternal ? '_blank' : undefined}
          rel={bridgeExternal ? 'noopener noreferrer' : undefined}
        >
          {bridgeLabel}
        </a>
      </div>

      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__col footer__brand">
            <BrandMark />
            <p className="footer__statement">
              Interface craft and backend engineering, built under one roof.
            </p>
          </div>

          <div className="footer__col footer__contact">
            <h2 className="footer__label">GET IN TOUCH</h2>
            <ul className="footer__list">
              {configuredEmail && (
                <li>
                  <a className="footer__link footer__link--email" href={`mailto:${configuredEmail}`}>
                    {configuredEmail} ↗
                  </a>
                </li>
              )}
              <li>
                <a
                  className="footer__link"
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB ↗
                </a>
              </li>
              <li>
                <a
                  className="footer__link"
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LINKEDIN ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__meta">
            <span>© {currentYear} {siteConfig.brand.name}</span>
            <span className="footer__sep" aria-hidden="true">·</span>
            <span>{siteConfig.owner.name}</span>
            <span className="footer__sep" aria-hidden="true">·</span>
            <span>{siteConfig.owner.roleSummary}</span>
          </div>

          <a className="footer__top-link" href="#index">
            <span>BACK TO TOP</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
