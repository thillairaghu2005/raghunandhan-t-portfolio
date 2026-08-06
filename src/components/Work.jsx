import './Timeline.css';

const workItems = [
  {
    title: 'Event Management',
    period: '2024',
    detail: 'This project centers on developing a responsive and interactive website utilizing modern web technologies such as HTML, CSS, JavaScript. It encompasses both front-end development, UI design, and database integration to manage dynamic content effectively.',
  },
  {
    title: 'Game Development - Unreal Engine',
    period: '2025',
    detail: 'Developed a 3D game using Unreal Engine 5, focusing on gameplay mechanics, level design, and physics-based interactions. Implemented core game logic using Blueprint scripting, including player controls, collision handling, scoring systems, and dynamic obstacles. Designed and optimized multiple levels with efficient asset integration.',
  },
];

const Work = () => (
  <section id="work" className="section section--dark">
    <div className="container">
      <div className="sec-label light">03 — PROJECTS</div>

      <div className="exp-layout">
        <h2 className="exp-title">
          <span className="text-orange">Projects.</span>
        </h2>

        <div className="exp-list">
          {workItems.map((w, i) => (
            <div key={i} className="exp-item">
              <span className="exp-num">0{i + 1}</span>
              <div className="exp-body">
                <h3 className="exp-role">{w.title}</h3>
                <span className="exp-period">{w.period}</span>
                <p className="exp-detail">{w.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Work;
