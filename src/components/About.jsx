import './About.css';

const About = () => (
  <section id="about" className="section section--cream">
    <div className="container">
      <div className="sec-label">01 — ABOUT</div>

      <div className="about-bento">
        {/* Big intro card */}
        <div className="ab-card ab-card--intro">
          <h2 className="ab-headline">
            I engineer software that<br />
            <span className="text-orange">moves fast</span> and<br />
            <span className="text-outline">scales hard.</span>
          </h2>
          <p className="ab-body">
            I’m a motivated Computer Science Engineering student passionate about building innovative, real-world technology solutions. With a strong foundation in problem-solving and hands-on development, I enjoy exploring emerging technologies and turning ideas into meaningful digital experiences. Adaptable, collaborative, and driven by continuous improvement, I thrive in team environments and aim to create solutions that make a measurable impact.
          </p>
        </div>

        {/* Skill tags cloud */}
        <div className="ab-card ab-card--tags">
          <span className="ab-tags-label">Core Beliefs</span>
          <div className="ab-tags">
            {['Speed is a feature', 'Ship with intent', 'AI-augmented', 'No silent failures', 'Data-driven'].map((t, i) => (
              <span key={i} className="ab-tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Location card */}
        <div className="ab-card ab-card--location">
          <span className="ab-loc-label">Location</span>
          <span className="ab-loc-val">India — IST UTC+5:30</span>
          <div className="ab-loc-dot"><span className="pulse" /></div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
