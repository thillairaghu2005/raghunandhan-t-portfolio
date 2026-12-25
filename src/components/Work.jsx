import './Timeline.css';
import useReveal from '../hooks/useReveal';

const workItems = [
  {
    title: 'Ultrasonic Structural Health Monitoring (SHM) Dashboard',
    period: 'ICISESSC-2026 PAPER · IOT · AI-ASSISTED',
    detail: 'Non-destructive concrete crack detection concept and dashboard pairing ultrasonic sensors, IoT over optical fiber, edge DAQ (Arduino/ESP32/Raspberry Pi), and ML/DL models (SVM, Random Forest, CNN) with waveform analysis, anomaly detection, and predictive maintenance workflows. Basis for the paper presented at ICISESSC-2026.',
  },
  {
    title: 'College Placement Management System',
    period: 'MYSQL · RELATIONAL DATABASE',
    detail: 'Manages student profiles, company details, job postings, applications, interview scheduling, and placement records with normalized tables, CRUD operations, joins, views, stored procedures, and triggers.',
  },
  {
    title: 'Event Management System',
    period: 'HTML · CSS · JS · PHP · MYSQL',
    detail: 'Full-stack web application built during the CodeBind Technologies internship (Dec 2024) for managing event workflows using HTML, CSS, JavaScript, PHP, and MySQL.',
  },
];

const Work = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="work" className={`section section--dark${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label light">03 — PROJECTS</div>

        <div className="exp-layout">
        <h2 className="exp-title section-title">
          <span className="text-orange">Projects.</span>
        </h2>

        <div className="exp-list">
          {workItems.map((w, i) => (
            <div key={i} className="exp-item">
              <span className="exp-num">0{i + 1}</span>
              <div className="exp-body">
                <h3 className="exp-role">{w.title}</h3>
                <span className="exp-period">{w.period}</span>
                <p className="exp-detail body-text">{w.detail}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
