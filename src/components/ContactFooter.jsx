import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandMark from './BrandMark.jsx';
import { scrollToSection } from './GlobalChrome.jsx';
import { getPrimaryContactHref, RESUME_URL, siteConfig } from '../config/siteConfig.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section 07 — Warm-Cream Contact Footer for Jai Baranwal.
 */
export default function ContactFooter({ selectedMission = null }) {
  const root = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const missionTitle = selectedMission?.title || '';
  const emailHref = getPrimaryContactHref(missionTitle);
  const hasResume = Boolean(RESUME_URL && RESUME_URL.trim());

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
    <footer className="site-footer" id="contact" ref={root} aria-label="Contact and footer">
      <div className="footer__bridge-wrap">
        <a className="footer__bridge" href={emailHref}>
          {missionTitle
            ? `EMAIL JAI — ${missionTitle} ↗`
            : `${siteConfig.contact.email} ↗`}
        </a>
      </div>

      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__col footer__brand">
            <BrandMark />
            <p className="footer__person">{siteConfig.owner.name}</p>
            <p className="footer__statement">
              {siteConfig.owner.roleSummary}. Interface craft and backend engineering, built under one roof.
            </p>
          </div>

          <div className="footer__col footer__contact">
            <h2 className="footer__label">GET IN TOUCH</h2>
            <ul className="footer__list">
              <li>
                <a className="footer__link footer__link--email" href={emailHref}>
                  {siteConfig.contact.email} ↗
                </a>
              </li>
              <li>
                <a className="footer__link" href={siteConfig.contact.phoneHref}>
                  {siteConfig.contact.phone} ↗
                </a>
              </li>
              <li>
                {hasResume ? (
                  <a
                    className="footer__link"
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    RESUME / CV ↗
                  </a>
                ) : (
                  <span className="footer__pending" aria-label="Resume link pending">
                    RESUME — LINK PENDING
                  </span>
                )}
              </li>
            </ul>
          </div>

          <div className="footer__col footer__social">
            <h2 className="footer__label">PROFILES</h2>
            <ul className="footer__list">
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
            <span>© {currentYear} {siteConfig.owner.name}</span>
            <span className="footer__sep" aria-hidden="true">·</span>
            <span>{siteConfig.owner.roleSummary}</span>
            <span className="footer__sep" aria-hidden="true">·</span>
            <span>{siteConfig.owner.location}</span>
          </div>

          <a
            className="footer__top-link"
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('index');
            }}
          >
            <span>BACK TO TOP</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
