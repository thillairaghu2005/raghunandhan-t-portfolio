import { CORE_BELIEFS, SITE } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './About.css';

const About = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      className={`section section--cream${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label">01 — ABOUT</div>

        <div className="about-bento">
          <div className="ab-card ab-card--intro">
            <h2 className="ab-headline section-title">
              <span className="ab-line">I build software grounded</span>
              <span className="ab-line">
                in <span className="text-orange">solid fundamentals</span> and
              </span>
              <span className="ab-line">
                <span className="text-outline">practical delivery.</span>
              </span>
            </h2>
            <p className="ab-body body-text">
              I&rsquo;m Raghunandhan T, a B.E. Computer Science Engineering student at Panimalar
              Engineering College (2023–2027). My work spans Java and relational databases,
              React-based web apps, Unreal Engine 5 development, and applied cloud/AI coursework.
              Across three internships and an ICISESSC-2026 conference paper, I focus on turning
              requirements into working systems with clean structure.
            </p>
          </div>

          <div className="ab-card ab-card--tags">
            <span className="ab-tags-label">Engineering Focus</span>
            <ul className="ab-tags" aria-label="Engineering focus areas">
              {CORE_BELIEFS.map((t) => (
                <li key={t} className="ab-tag caption">{t}</li>
              ))}
            </ul>
          </div>

          <div className="ab-card ab-card--location">
            <span className="ab-loc-label">Based In</span>
            <span className="ab-loc-val">{SITE.location}</span>
            <div className="ab-loc-dot">
              <span className="pulse" aria-hidden="true" />
              <span className="ab-loc-status caption">{SITE.availability}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
