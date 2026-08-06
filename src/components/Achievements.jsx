import './Achievements.css';

const Achievements = () => (
  <section id="achievements" className="section section--cream">
    <div className="container">
      <div className="sec-label">06 — RECOGNITION</div>

      <div className="ach-bento">
        <div className="ach-card ach-card--feat">
          <span className="ach-roman">I</span>
          <h3 className="ach-title">Web Development Intern Certificate</h3>
          <p className="ach-desc"></p>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">II</span>
          <h3 className="ach-title">Unreal Engine 5 Game Development Certification</h3>
          <p className="ach-desc"></p>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">III</span>
          <h3 className="ach-title">Microsoft AI Azure</h3>
          <p className="ach-desc"></p>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">IV</span>
          <h3 className="ach-title">Generative AI</h3>
          <p className="ach-desc"></p>
        </div>

        <div className="ach-card ach-card--dark">
          <span className="ach-roman">V</span>
          <h3 className="ach-title">THREX Hackathon - SRM KTR</h3>
          <p className="ach-desc">Ranked 24th out of 115 participating teams. Gained valuable exposure pitching to investors and understanding product-market strategy.</p>
        </div>

        <div className="ach-card ach-card--cta">
          <span className="ach-cta-text">Want to see full credentials?</span>
          <a href="mailto:raghunandhanthillai0@gmail.com" className="ach-link">
            Get in Touch <span className="arr">&#x2192;</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
