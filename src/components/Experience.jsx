import { EXPERIENCES } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './Timeline.css';

const Experience = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="experience"
      className={`section section--dark${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label light">05 — EXPERIENCE</div>

        <div className="exp-layout">
          <h2 className="exp-title section-title">
            Career <span className="text-orange">Timeline.</span>
          </h2>

          <div className="exp-list">
            {EXPERIENCES.map((e, i) => (
              <article key={e.company} className="exp-item">
                <span className="exp-num">0{i + 1}</span>
                <div className="exp-body">
                  <span className="exp-period">{e.period}</span>
                  <h3 className="exp-role">{e.company}</h3>
                  <p className="exp-subtitle">{e.role}</p>
                  <p className="exp-detail body-text">{e.detail}</p>
                  <ul className="exp-tags" aria-label={`Focus areas at ${e.company}`}>
                    {e.tags.map((tag) => (
                      <li key={tag} className="exp-tag caption">{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
