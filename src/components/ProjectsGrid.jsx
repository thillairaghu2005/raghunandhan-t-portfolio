import './ProjectsGrid.css';
import useReveal from '../hooks/useReveal';

const educationItems = [
  {
    index: '01',
    name: 'Panimalar Engineering College',
    type: 'CGPA 7.2/10 · 0 Arrears',
    year: '2023–2027',
    desc: 'B.E. Computer Science and Engineering · Autonomous (Affiliated to Anna University), Chennai. Semesters 1–7 cleared on first attempt (60 Pass, 2 CS).',
    size: 'large',
    accent: '#ff4400',
  },
];

const semesterResults = [
  { sem: 'S1', session: 'Nov 2023', gpa: '7.05' },
  { sem: 'S2', session: 'Apr 2024', gpa: '7.25' },
  { sem: 'S3', session: 'Nov 2024', gpa: '7.48' },
  { sem: 'S4', session: 'Apr 2025', gpa: '7.29' },
  { sem: 'S5', session: 'Nov 2025', gpa: '7.04' },
  { sem: 'S6', session: 'Apr 2026', gpa: '6.91' },
  { sem: 'S7', session: 'Nov 2026', gpa: '7.00' },
];

const ProjectsGrid = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className={`section section--dark${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label light">02 — EDUCATION</div>

        <div className="projects-bento">
        {educationItems.map((p, i) => (
          <div key={i} className={`pb-card pb-card--${p.size}`}>
            <div className="pb-top">
              <span className="pb-index" style={{ color: p.accent }}>{p.index}</span>
              <span className="pb-year">{p.year}</span>
            </div>
            <h3 className="pb-name">{p.name}</h3>
            <p className="pb-desc">{p.desc}</p>
            <div className="pb-bottom">
              <span className="pb-type">{p.type}</span>
              <span className="pb-arrow">&#x2197;</span>
            </div>
          </div>
        ))}

          <div className="pb-card pb-card--side">
            <div className="pb-top">
              <span className="pb-index" style={{ color: '#ff4400' }}>02</span>
              <span className="pb-year">SEM 1–7</span>
            </div>
            <h3 className="pb-name pb-name--sm">Semester Snapshot</h3>
            <div className="sem-grid">
              {semesterResults.map((r) => (
                <div key={r.sem} className="sem-chip">
                  <span className="sem-label">{r.sem}</span>
                  <span className="sem-gpa">{r.gpa}</span>
                  <span className="sem-session">{r.session}</span>
                </div>
              ))}
            </div>
            <div className="pb-bottom">
              <span className="pb-type">Zero Arrears</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
