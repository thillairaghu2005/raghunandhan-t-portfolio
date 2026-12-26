import { EDUCATION, SEMESTER_RESULTS } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './ProjectsGrid.css';

const ProjectsGrid = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="education"
      className={`section section--dark${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label light">02 — EDUCATION</div>

        <div className="projects-bento">
          <article className="pb-card pb-card--large">
            <div className="pb-top">
              <span className="pb-index">{EDUCATION.index}</span>
              <span className="pb-year">{EDUCATION.period}</span>
            </div>
            <h2 className="pb-name section-title">{EDUCATION.institution}</h2>
            <p className="pb-degree">{EDUCATION.degree}</p>
            <p className="pb-desc">{EDUCATION.affiliation}. {EDUCATION.summary}</p>
            <div className="pb-bottom">
              <span className="pb-type">{EDUCATION.badge}</span>
            </div>
          </article>

          <article className="pb-card pb-card--side">
            <div className="pb-top">
              <span className="pb-index">02</span>
              <span className="pb-year">SEM 1–7</span>
            </div>
            <h3 className="pb-name pb-name--sm">Semester Progression</h3>
            <ul className="sem-grid" aria-label="Semester-wise GPA results">
              {SEMESTER_RESULTS.map((r) => (
                <li key={r.sem} className="sem-chip">
                  <span className="sem-label">{r.sem}</span>
                  <span className="sem-gpa">{r.gpa.toFixed(2)}</span>
                  <span className="sem-bar" aria-hidden="true">
                    <span
                      className="sem-bar-fill"
                      style={{ transform: `scaleX(${Math.min(1, r.gpa / 10)})` }}
                    />
                  </span>
                  <span className="sem-session">{r.session}</span>
                </li>
              ))}
            </ul>
            <div className="pb-bottom">
              <span className="pb-type">First-Attempt Clear &middot; Zero Arrears</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
