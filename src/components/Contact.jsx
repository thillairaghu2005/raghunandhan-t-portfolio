import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './Contact.css';

const Contact = () => {
  const { ref, isVisible } = useReveal();
  const [copyState, setCopyState] = useState('idle');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 2600);
  };

  return (
    <section
      id="contact"
      className={`contact-section${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="contact-noise" aria-hidden="true" />

      <div className="container">
        <div className="sec-label light">07 — CONTACT</div>

        <div className="contact-layout">
          <div className="contact-left">
            <h2 className="contact-hl section-title">
              Let&rsquo;s Build<br />
              <span className="contact-white">Something</span><br />
              <span className="contact-outline">Dependable.</span>
            </h2>

            <div className="contact-email-row">
              <a href={`mailto:${SITE.email}`} className="contact-email-btn">
                {SITE.email} <span className="arr" aria-hidden="true">&#x2197;</span>
              </a>
            </div>

            <div className="contact-actions">
              <button
                type="button"
                className={`copy-email-btn button-text${copyState === 'copied' ? ' is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copyState === 'copied'
                  ? 'Email Copied'
                  : copyState === 'failed'
                    ? 'Select Email Above'
                    : 'Copy Email'}
              </button>
              <a
                href={SITE.resumePath}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline button-text"
              >
                Download Resume
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copyState === 'copied'
                ? 'Email address copied to clipboard'
                : copyState === 'failed'
                  ? 'Unable to copy automatically. Please use the email link above.'
                  : ''}
            </span>
          </div>

          <div className="contact-right">
            <div className="contact-info-grid">
              <div className="ci-block">
                <span className="ci-label">Location</span>
                <span className="ci-val">{SITE.location}</span>
              </div>
              <div className="ci-block">
                <span className="ci-label">Availability</span>
                <span className="ci-val">{SITE.availability}</span>
              </div>
              <div className="ci-block">
                <span className="ci-label">Degree</span>
                <span className="ci-val">B.E. CSE &rsquo;27 (0 Arrears)</span>
              </div>
              <div className="ci-block">
                <span className="ci-label">Stack</span>
                <span className="ci-val">Java &middot; React &middot; MySQL &middot; Cloud</span>
              </div>
            </div>

            <div className="contact-links">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-link"
              >
                GitHub <span aria-hidden="true">&#x2197;</span>
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-link"
              >
                LinkedIn <span aria-hidden="true">&#x2197;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
