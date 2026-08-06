import './Skills.css';

const skills = [
  { name: 'React', pct: 95 },
  { name: 'Node.js', pct: 91 },
  { name: 'TypeScript', pct: 88 },
  { name: 'Python', pct: 83 },
  { name: 'Java', pct: 85 },
  { name: 'Unreal Engine 5', pct: 85 },
];

const Skills = () => (
  <section id="skills" className="section section--cream">
    <div className="container">
      <div className="sec-label">04 — TECHNICAL STACK</div>

      <div className="skills-bento">
        {/* Intro card takes full left column */}
        <div className="sk-intro">
          <h2 className="sk-headline">
            Precision<br />
            <span className="text-orange">Tools.</span>
          </h2>
          <p className="sk-sub">
            A curated stack built for scalability, speed, and long-term maintainability.
          </p>
        </div>

        {/* Skills grid */}
        <div className="sk-grid">
          {skills.map((s, i) => (
            <div key={i} className="sk-card">
              <div className="sk-row">
                <span className="sk-name">{s.name}</span>
                <span className="sk-pct">{s.pct}%</span>
              </div>
              <div className="sk-bar-bg">
                <div className="sk-bar-fill" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Skills;
