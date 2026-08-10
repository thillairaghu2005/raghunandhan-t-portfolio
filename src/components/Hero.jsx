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
              Computer Science Engineering student building practical<br />
              software with Java, React, and AI fundamentals.
            </p>
            <div className="hero-actions">
              <a href="#experience" className="btn-primary button-text">
                View Experience <span className="arr">&#x2192;</span>
              </a>
              <a href="#contact" className="btn-outline button-text">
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
                   // Hand-tuned for the crop/framing of raghu.png and raghu.webp/avif; re-tune if those sources are re-cropped or replaced.
                   transform: isMobile
                     ? 'scale(1.1) translateX(0px) translateY(30px)'
                    : 'scale(1.5) translateX(0px) translateY(50px)',
                  transformOrigin: 'center bottom',
                  transition: 'transform 0.4s ease'
                }}
              />
            </picture>
            <div className="hb-img-tag caption">RAGHUNANDHAN T — SWE</div>
          </div>

          <div className="hb-card hb-card--wide">
            <span className="hb-tag-line caption">
              Java · React · Node.js · Next.js · Generative AI
            </span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-bar" />
        <span className="caption">SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
