import './About.css';
import useReveal from '../hooks/useReveal';

const About = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className={`section section--cream${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label">01 — ABOUT</div>

        <div className="about-bento">
        {/* Big intro card */}
        <div className="ab-card ab-card--intro">
          <h2 className="ab-headline section-title">
            <span className="ab-line">I engineer software that</span>
            <span className="ab-line">
              <span className="text-orange">moves fast</span> and
            </span>
            <span className="ab-line">
              <span className="text-outline">scales hard.</span>
            </span>
          </h2>
          <p className="ab-body body-text">
            I’m a Computer Science Engineering student focused on building useful, real-world software. I enjoy solving problems with Java, web technologies, and emerging AI tools while growing through hands-on projects, internships, and collaborative teams.
          </p>
        </div>

        {/* Skill tags cloud */}
        <div className="ab-card ab-card--tags">
          <span className="ab-tags-label">Core Beliefs</span>
          <div className="ab-tags">
            {['Java-first', 'Problem solving', 'Team collaboration', 'AI fundamentals', 'Keep learning'].map((t, i) => (
              <span key={i} className="ab-tag caption">{t}</span>
            ))}
          </div>
        </div>

        {/* Location card */}
        <div className="ab-card ab-card--location">
          <span className="ab-loc-label">Location</span>
           <span className="ab-loc-val">Chennai, India</span>
          <div className="ab-loc-dot"><span className="pulse" /></div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default About;
