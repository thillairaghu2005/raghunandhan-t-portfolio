import { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // run once on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-body">
        <div className="hero-left">
          <h1 className="hero-hl">
            <span className="hl-row">
              <span className="hl-outline">BUILD</span>
              <span className="hl-fill">ING</span>
            </span>
            <span className="hl-row hl-row--indent">
              <span className="hl-fill">DIGI</span>
              <span className="hl-orange">TAL</span>
            </span>
            <span className="hl-row">
              <span className="hl-outline">EXPERI</span>
              <span className="hl-fill">ENCE</span>
            </span>
          </h1>

          <div className="hero-meta">
            <p className="hero-desc">
              Software Engineer crafting high-performance,<br />
              scalable systems with visual precision.
            </p>
            <div className="hero-actions">
              <a href="#experience" className="btn-primary">
                View Experience <span className="arr">&#x2192;</span>
              </a>
              <a href="#contact" className="btn-outline">
                Let's Talk
              </a>
            </div>
          </div>
        </div>

        {/* Mini bento in hero */}
        <div className="hero-bento">
          <div className="hb-card hb-card--img">
            <picture>
              <source srcSet="/raghu.avif" type="image/avif" />
              <source srcSet="/raghu.webp" type="image/webp" />
              <img
                src="/raghu.png"
                alt="Raghunandhan T"
                width={1024}
                height={1024}
                fetchPriority="high"
                style={{
                  transform: isMobile
                    ? 'scale(1.1) translateX(0px) translateY(30px)'
                    : 'scale(1.5) translateX(0px) translateY(50px)',
                  transformOrigin: 'center bottom',
                  transition: 'transform 0.4s ease'
                }}
              />
            </picture>
            <div className="hb-img-tag">RAGHUNANDHAN T — SWE</div>
          </div>

          <div className="hb-card hb-card--wide">
            <span className="hb-tag-line">
              Full Stack · Java · Python · AI · Game Development
            </span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-bar" />
        <span>SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
