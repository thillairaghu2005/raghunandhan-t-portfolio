import { useEffect, useState } from 'react';
import { SITE } from '../data/portfolio';
import './Hero.css';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-body">
        <div className="hero-left">
          <h1 className="hero-title">
            <span className="hero-line">
              <span className="hero-outline">BUILD</span>
              <span className="hero-fill">ING</span>
            </span>
            <span className="hero-line hero-line--indent">
              <span className="hero-fill">DIGI</span>
              <span className="hero-accent">TAL</span>
            </span>
            <span className="hero-line">
              <span className="hero-outline">EXPERI</span>
              <span className="hero-fill">ENCE</span>
            </span>
          </h1>

          <div className="hero-meta">
            <p className="hero-desc body-text">
              I&rsquo;m a final-year Computer Science Engineering student with a strong interest in
              software development, emerging technologies, and practical problem-solving. I enjoy
              turning ideas into reliable solutions through continuous learning and hands-on
              engineering, with an adaptable mindset and attention to detail focused on building
              dependable digital experiences.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn-primary button-text">
                Explore My Work <span className="arr" aria-hidden="true">&#x2192;</span>
              </a>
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
            <div className="hero-profiles" aria-label="Verified profiles">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="hero-profile-link caption">
                GitHub <span aria-hidden="true">&#x2197;</span>
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hero-profile-link caption">
                LinkedIn <span aria-hidden="true">&#x2197;</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="hero-profile-link caption">
                Email <span aria-hidden="true">&#x2197;</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-bento">
          <div className="hb-card hb-card--img">
            <picture>
              <source srcSet="/raghu.avif" type="image/avif" />
              <source srcSet="/raghu.webp" type="image/webp" />
              <img
                src="/raghu.png"
                alt="Portrait of Raghunandhan T, Computer Science Engineering student"
                width={1024}
                height={1024}
                fetchPriority="high"
                style={{
                  transform: isMobile
                    ? 'scale(1.1) translateX(0px) translateY(30px)'
                    : 'scale(1.5) translateX(0px) translateY(50px)',
                  transformOrigin: 'center bottom',
                  transition: 'transform 0.4s ease',
                }}
              />
            </picture>
            <div className="hb-img-tag caption">RAGHUNANDHAN T &middot; SWE &rsquo;27</div>
          </div>

          <div className="hb-card hb-card--wide">
            <span className="hb-tag-line caption">
              Java &middot; React &middot; MySQL &middot; AWS &middot; Azure AI
            </span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <div className="scroll-bar" />
        <span className="caption">SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
