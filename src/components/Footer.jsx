import { SITE } from '../data/portfolio';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <a href="#hero" className="footer-logo">
        {SITE.brandMark}
        <span className="logo-dot" aria-hidden="true">.</span>
      </a>
      <span className="footer-copy">Built with React &amp; Vite &middot; 2026</span>
      <nav className="footer-links" aria-label="Footer">
        <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${SITE.email}`}>Email</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
