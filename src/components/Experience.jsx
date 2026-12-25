import './Timeline.css';
import useReveal from '../hooks/useReveal';

const experiences = [
  {
    role: 'Monolith Technologies Pvt. Ltd. — Game Development Intern',
    period: 'JUN–SEP 2025 · CHENNAI',
    detail: 'Completed a 3-month internship (2 Jun – 1 Sep 2025). Developed gameplay mechanics, designed levels, and built interactive features in Unreal Engine 5 while collaborating on game development workflows.',
  },
  {
    role: 'Microsoft / Edunet Foundation / AICTE — AI Azure Intern',
    period: 'MAY–JUN 2025 · VIRTUAL (4 WEEKS)',
    detail: 'Completed the 4-week AI Azure internship (13 May – 13 Jun 2025) covering AI/ML/DL fundamentals, Generative AI on Azure, Azure Custom Vision, and neural networks.',
  },
  {
    role: 'CodeBind Technologies — Web Development Intern',
    period: 'DEC 2024 · CHENNAI',
    detail: 'Completed a Web Development internship and inplant training (23–27 Dec 2024), building an Event Management System with HTML, CSS, JavaScript, PHP, and MySQL.',
  },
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
