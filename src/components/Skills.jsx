import { SKILL_GROUPS } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './Skills.css';

const Skills = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="skills"
      className={`section section--cream${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label">04 — TECHNICAL STACK</div>

        <div className="skills-bento">
          <div className="sk-intro">
            <h2 className="sk-headline section-title">
              Precision <span className="text-orange">Tools.</span>
            </h2>
            <p className="sk-sub body-text">
              Languages, frameworks, databases, and cloud platforms applied across coursework,
              certifications, and internship projects.
            </p>
          </div>

          <div className="sk-grid">
            {SKILL_GROUPS.map((group) => (
              <article key={group.name} className="sk-card sk-card--group">
                <h3 className="sk-group-name">{group.name}</h3>
                <ul className="sk-group-list">
                  {group.items.map((item) => (
                    <li key={item} className="caption">{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
