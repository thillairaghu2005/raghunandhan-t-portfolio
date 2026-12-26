import {
  ACHIEVEMENTS,
  ADDITIONAL_CREDENTIALS,
  FEATURED_CERTIFICATIONS,
} from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './Achievements.css';

const Achievements = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="achievements"
      className={`section section--cream${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label">06 — RECOGNITION</div>

        <div className="recognition-groups">
          <div className="recognition-group">
            <div className="recognition-header">
              <h2 className="recognition-heading section-title">Certifications</h2>
              <span className="recognition-count caption">
                {FEATURED_CERTIFICATIONS.length + ADDITIONAL_CREDENTIALS.length} Verified Credentials
              </span>
            </div>

            <div className="cert-grid">
              {FEATURED_CERTIFICATIONS.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-index">{cert.index}</span>
                    <span className={`cert-badge cert-badge--${cert.badgeTone}`}>
                      {cert.badge}
                    </span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">
                    {cert.issuer} <span className="cert-dot" aria-hidden="true">&middot;</span>{' '}
                    <span className="cert-date">{cert.date}</span>
                  </p>
                  <div className="cert-footer">
                    <span className="cert-meta caption">{cert.meta}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="cred-strip">
              <div className="cred-strip-head">
                <span className="cred-strip-label">Skill Tests, Courses &amp; Workshops</span>
                <span className="cred-strip-count caption">
                  {ADDITIONAL_CREDENTIALS.length} Credentials
                </span>
              </div>
              <div className="cred-grid">
                {ADDITIONAL_CREDENTIALS.map((cred) => (
                  <article key={cred.title} className="cred-card">
                    <div className="cred-top">
                      <span className="cred-issuer-tag caption">{cred.issuer}</span>
                      <span className="cred-date caption">{cred.date}</span>
                    </div>
                    <h3 className="cred-title">{cred.title}</h3>
                    <span className="cred-meta caption">{cred.meta}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="recognition-group">
            <h2 className="recognition-heading section-title">Achievements</h2>
            <div className="ach-bento ach-bento--achievements">
              {ACHIEVEMENTS.map((item) => (
                <article key={item.title} className="ach-card">
                  <span className="ach-roman" aria-hidden="true">{item.roman}</span>
                  <h3 className="ach-title">{item.title}</h3>
                  <p className="ach-desc">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
