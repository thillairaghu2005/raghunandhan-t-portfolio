import './Timeline.css';

const experiences = [
  { role: 'Intern, CODEBIND TECHNOLOGIES', period: '2024', detail: 'Gained hands-on experience in full-stack web development by contributing to real-time projects, building responsive user interfaces with HTML, CSS, and JavaScript, implementing server-side logic and database integration, managing deployments, and collaborating within professional development workflows.' },
  { role: 'Monolith Research and Training Labs Pvt. Ltd.', period: 'June 2025 - September 2025', detail: 'Gained hands-on experience in game development during an internship by contributing to real-time projects, implementing gameplay mechanics and interactive features in Unreal Engine 5 using Blueprints, and collaborating with team members to understand development pipelines, problem-solving strategies, and production workflows.' },
];

const Experience = () => (
  <section id="experience" className="section section--dark">
    <div className="container">
      <div className="sec-label light">05 — EXPERIENCE</div>

      <div className="exp-layout">
        <h2 className="exp-title">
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
                <p className="exp-detail">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
