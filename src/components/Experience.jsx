import './Timeline.css';
import useReveal from '../hooks/useReveal';

const experiences = [
  { role: 'Monolith Research and Training Labs Pvt. Ltd. — Game Development', period: 'Jun–Sep 2025', detail: 'Developed gameplay mechanics, designed levels, and built interactive features in Unreal Engine 5 while collaborating with the team on game development workflows.' },
  { role: 'CodeBind Technologies — Web Development', period: 'Dec 2024', detail: 'Built responsive interfaces with HTML, CSS, and JavaScript while practicing frontend workflows, debugging, and collaborative development.' },
];

const Experience = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="experience" className={`section section--dark${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label light">05 — EXPERIENCE</div>

        <div className="exp-layout">
        <h2 className="exp-title section-title">
          Career<br />
          <span className="text-orange">Timeline.</span>
        </h2>

        <div className="exp-list">
          {experiences.map((e, i) => (
            <div key={i} className="exp-item">
              <span className="exp-num">0{i + 1}</span>
              <div className="exp-body">
                <h3 className="exp-role">{e.role}</h3>
                <span className="exp-period">{e.period}</span>
                <p className="exp-detail body-text">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
