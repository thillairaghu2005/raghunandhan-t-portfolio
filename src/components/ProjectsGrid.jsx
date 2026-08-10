import './ProjectsGrid.css';
import useReveal from '../hooks/useReveal';

const projects = [
  {
    index: '01',
    name: 'Panimalar Engineering College',
    type: 'CGPA 7.2/10',
    year: '2023–2027',
    desc: 'B.E. Computer Science and Engineering',
    size: 'large',
    accent: '#ff4400',
  },
];

const ProjectsGrid = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className={`section section--dark${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label light">02 — EDUCATION</div>

        <div className="projects-bento">
        {projects.map((p, i) => (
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
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
