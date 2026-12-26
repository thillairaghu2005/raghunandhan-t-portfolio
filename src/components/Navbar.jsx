import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SITE } from '../data/portfolio';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const firstDrawerLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 40);
        setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Track active section in viewport
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll & manage focus when mobile drawer toggles
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen) {
      wasOpenRef.current = true;
      window.requestAnimationFrame(() => firstDrawerLinkRef.current?.focus());
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      burgerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => {
    document.body.style.overflow = '';
    wasOpenRef.current = false;
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}
        aria-label="Primary"
      >
        <a href="#hero" className="nav-logo" aria-label={`${SITE.name} — Back to top`}>
          {SITE.brandMark}
          <span className="logo-dot" aria-hidden="true">.</span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <a href={`mailto:${SITE.email}`} className="nav-cta button-text">
            Hire Me
          </a>
          <a
            href={SITE.resumePath}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta btn-outline button-text"
          >
            Resume
          </a>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className={`nav-burger${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-drawer"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <div
          className="nav-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
        />
      </nav>

      <div
        id="nav-drawer"
        className={`nav-drawer${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className="nav-drawer-links">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              ref={i === 0 ? firstDrawerLinkRef : undefined}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${SITE.email}`}
            className="nav-drawer-cta button-text"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Hire Me <span className="arr" aria-hidden="true">&#x2192;</span>
          </a>
          <a
            href={SITE.resumePath}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="nav-drawer-cta btn-outline button-text"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Download Resume <span className="arr" aria-hidden="true">&#x2192;</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
