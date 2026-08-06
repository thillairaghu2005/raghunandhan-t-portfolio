import './Contact.css';

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="contact-noise" aria-hidden="true" />

    <div className="container">
      <div className="sec-label light">07 — CONTACT</div>

      <div className="contact-layout">
        <div className="contact-left">
          <h2 className="contact-hl">
            Let's Build<br />
            <span className="contact-white">Something</span><br />
            <span className="contact-outline">Remarkable.</span>
          </h2>

          <a href="mailto:raghunandhanthillai0@gmail.com" className="contact-email-btn">
            raghunandhanthillai0@gmail.com <span className="arr">&#x2197;</span>
          </a>
        </div>

        <div className="contact-right">
          <div className="contact-info-grid">
            <div className="ci-block">
              <span className="ci-label">Location</span>
              <span className="ci-val">India — IST</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Availability</span>
              <span className="ci-val">Open to Work</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Response</span>
              <span className="ci-val">Within 24hr</span>
            </div>
            <div className="ci-block">
              <span className="ci-label">Stack</span>
              <span className="ci-val">Full Stack + AI</span>
            </div>
          </div>

          <div className="contact-links">
            <a href="https://github.com/thillairaghu2005/" target="_blank" rel="noreferrer" className="cl-link">GitHub</a>
            <a href="https://linkedin.com/in/raghunandhan-t-aaa678356/" target="_blank" rel="noreferrer" className="cl-link">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
