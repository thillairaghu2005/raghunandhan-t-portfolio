import './Achievements.css';
import useReveal from '../hooks/useReveal';

const certifications = [
  {
    title: 'Software Programmer – Java (Gold)',
    detail: 'FutureSkills Prime / NASSCOM · Apr 2026 · Score 96%',
  },
  {
    title: 'NPTEL Elite – Introduction to IoT',
    detail: 'IIT Kharagpur / SWAYAM · Apr 2026',
  },
  {
    title: 'Microsoft AI Azure Internship',
    detail: 'Microsoft / Edunet Foundation / AICTE · Jun 2025',
  },
  {
    title: 'Cybersecurity Analysis & Design (Gold)',
    detail: 'FutureSkills Prime / NASSCOM · Jun 2024 · Score 88.25%',
  },
];

const achievements = [
  'Presented paper "Crack Detection in Concrete Structures Using Ultrasonic Sensors" at ICISESSC-2026',
  'Completed Game Development and Web Development internships',
  'Participated in THREX Hackathon',
];

const Achievements = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="achievements" className={`section section--cream${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label">06 — RECOGNITION</div>

        <div className="recognition-groups">
        <div className="recognition-group">
          <h2 className="recognition-heading section-title">Certifications</h2>
          <div className="ach-bento ach-bento--certifications">
            {certifications.map((cert, i) => (
              <div key={cert.title} className="ach-card ach-card--dark">
                <span className="ach-roman">{['I', 'II', 'III', 'IV'][i]}</span>
                <h3 className="ach-title">{cert.title}</h3>
                <p className="ach-desc">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="recognition-group">
          <h2 className="recognition-heading section-title">Achievements</h2>
          <div className="ach-bento ach-bento--achievements">
            {achievements.map((achievement, i) => (
              <div key={achievement} className="ach-card">
                <span className="ach-roman">{['I', 'II', 'III'][i]}</span>
                <h3 className="ach-title">{achievement}</h3>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
