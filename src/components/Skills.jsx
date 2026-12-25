import './Skills.css';
import useReveal from '../hooks/useReveal';

const skillGroups = [
  {
    name: 'Languages & Core',
    items: ['Java', 'Python (basic)', 'C (basic)', 'PHP', 'SQL', 'OOP', 'DSA'],
  },
  {
    name: 'Web & Databases',
    items: ['React', 'Next.js', 'Node.js', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Git/GitHub'],
  },
  {
    name: 'Cloud, AI & Domains',
    items: ['AWS Cloud Essentials', 'Azure AI', 'Generative AI basics', 'IoT Fundamentals', 'Cybersecurity', 'Data Analytics', 'Unreal Engine 5'],
  },
  {
    name: 'Soft Skills',
    items: ['Problem solving', 'Analytical thinking', 'Technical communication', 'Team collaboration', 'Time management'],
  },
];

const Skills = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className={`section section--cream${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label">04 — TECHNICAL STACK</div>

        <div className="skills-bento">
        {/* Intro card takes full left column */}
        <div className="sk-intro">
          <h2 className="sk-headline section-title">
            Precision<br />
            <span className="text-orange">Tools.</span>
          </h2>
          <p className="sk-sub body-text">
            A curated stack built for scalability, speed, and long-term maintainability.
          </p>
        </div>

        {/* Skills grid */}
        <div className="sk-grid">
          {skillGroups.map((group) => (
            <div key={group.name} className="sk-card sk-card--group">
              <h3 className="sk-group-name">{group.name}</h3>
              <ul className="sk-group-list">
                {group.items.map((item) => <li key={item} className="caption">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
