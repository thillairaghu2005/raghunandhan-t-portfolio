import './Contact.css';
import useReveal from '../hooks/useReveal';

const Contact = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="contact" className={`contact-section${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="contact-noise" aria-hidden="true" />

      <div className="container">
      <div className="sec-label light">07 — CONTACT</div>

      <div className="contact-layout">
        <div className="contact-left">
          <h2 className="contact-hl section-title">
            Let's Build<br />
            <span className="contact-white">Something</span><br />
            <span className="contact-outline">Remarkable.</span>
          </h2>

          <div className="contact-actions">
            <a href="mailto:raghunandhanthillai0@gmail.com" className="contact-email-btn">
              raghunandhanthillai0@gmail.com <span className="arr">&#x2197;</span>
            </a>
            <a href="/resume.pdf" download target="_blank" rel="noreferrer" className="btn-outline button-text">
              Download Resume
            </a>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-info-grid">
            <div className="ci-block">
              <span className="ci-label">Location</span>
              <span className="ci-val">Chennai, India</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Availability</span>
              <span className="ci-val">Open to SWE Roles &amp; Internships, 2027</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Focus</span>
              <span className="ci-val">Computer Science</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Stack</span>
              <span className="ci-val">Java · React · Cloud · AI</span>
            </div>
          </div>

          <div className="contact-links">
            <a href="https://github.com/thillairaghu2005" target="_blank" rel="noreferrer" className="cl-link">GitHub</a>
            <a href="https://linkedin.com/in/raghunandhan-t-aaa678356" target="_blank" rel="noreferrer" className="cl-link">LinkedIn</a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Contact;
