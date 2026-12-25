import { useEffect, useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Restore scroll synchronously so the browser's anchor jump isn't blocked
  const closeMenu = () => {
    document.body.style.overflow = '';
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}>
        <div className="nav-logo">
          RAGHUNANDHAN T<span className="logo-dot">.</span>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Stack</a>
          <a href="#experience">XP</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a href="mailto:raghunandhanthillai0@gmail.com" className="nav-cta button-text">
            Hire Me
          </a>
          <a href="/resume.pdf" download target="_blank" rel="noreferrer" className="nav-cta btn-outline button-text">
            Download Resume
          </a>
        </div>

        <button
          type="button"
          className={`nav-burger${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-drawer"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Rendered as a sibling of <nav>: a fixed child inside a backdrop-filtered
          ancestor would size against the navbar instead of the viewport */}
      <div
        id="nav-drawer"
        className={`nav-drawer${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className="nav-drawer-links">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#skills" onClick={closeMenu}>Stack</a>
          <a href="#experience" onClick={closeMenu}>XP</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="mailto:raghunandhanthillai0@gmail.com" className="nav-drawer-cta button-text" onClick={closeMenu}>
            Hire Me <span className="arr">&#x2192;</span>
          </a>
          <a href="/resume.pdf" download target="_blank" rel="noreferrer" className="nav-drawer-cta btn-outline button-text" onClick={closeMenu}>
            Download Resume <span className="arr">&#x2192;</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
