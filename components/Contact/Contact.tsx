'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './Contact.module.scss';
import { PERSONAL_INFO } from '@/data/resume';

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const magneticButtonRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  // Magnetic button effect on desktop
  useGSAP(
    () => {
      const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!isFine || !magneticButtonRef.current) return;

      const btn = magneticButtonRef.current;
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

      const onMouseMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.25;
        const deltaY = (e.clientY - centerY) * 0.25;
        xTo(deltaX);
        yTo(deltaY);
      };

      const onMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      btn.addEventListener('mousemove', onMouseMove);
      btn.addEventListener('mouseleave', onMouseLeave);

      return () => {
        btn.removeEventListener('mousemove', onMouseMove);
        btn.removeEventListener('mouseleave', onMouseLeave);
      };
    },
    { scope: containerRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const topEl = document.querySelector('#top');
    if (topEl) {
      topEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className={styles.contactSection}
      aria-labelledby="contact-heading"
      data-theme="dark"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionIndex}>05 / CONTACT & RESUME</span>
          <div className={styles.availabilityBadge}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>AVAILABLE FOR HIRE</span>
          </div>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.headingCol}>
            <h2 id="contact-heading" className={styles.giantHeading}>
              LET’S BUILD <span>SOMETHING</span> EXTRAORDINARY.
            </h2>
            <p className={styles.subheading}>
              Whether you need an experienced frontend architect to lead client platforms,
              optimize Core Web Vitals to 90+, or engineer scalable Next.js systems.
            </p>
          </div>

          <div className={styles.actionsCol}>
            <div className={styles.contactCard}>
              <div className={styles.contactField}>
                <span className={styles.fieldLabel}>ELECTRONIC MAIL</span>
                <button
                  type="button"
                  className={styles.copyEmailButton}
                  onClick={handleCopyEmail}
                  title="Click to copy email address"
                  aria-label={`Copy email: ${PERSONAL_INFO.email}`}
                >
                  <span className={styles.emailText}>{PERSONAL_INFO.email}</span>
                  <span className={styles.copyTag}>
                    {copied ? 'COPIED!' : 'CLICK TO COPY'}
                  </span>
                </button>
              </div>

              <div className={styles.contactField}>
                <span className={styles.fieldLabel}>TELEPHONE</span>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className={styles.phoneLink}
                >
                  {PERSONAL_INFO.phoneFormatted}
                </a>
              </div>

              <div className={styles.contactField}>
                <span className={styles.fieldLabel}>LOCATION</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <div className={styles.resumeButtonWrap}>
                <a
                  ref={magneticButtonRef}
                  href={`/${PERSONAL_INFO.resumeFileName}`}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className={styles.resumeButton}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Pratik Kumawat Resume PDF"
                >
                  <span>DOWNLOAD RESUME [.PDF]</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className={styles.footer} role="contentinfo">
          <div className={styles.copyright}>
            © {currentYear} {PERSONAL_INFO.name.toUpperCase()} — ALL RIGHTS RESERVED
          </div>
          <div className={styles.footerTech}>
            BUILT WITH NEXT.JS APP ROUTER + GSAP + SCSS
          </div>
          <button
            type="button"
            className={styles.backToTop}
            onClick={handleBackToTop}
            aria-label="Back to top of page"
          >
            <span>BACK TO TOP</span>
            <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>

      {/* Copied Toast Notification */}
      {copied && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span>✓</span>
          <span>EMAIL COPIED TO CLIPBOARD</span>
        </div>
      )}
    </section>
  );
}
