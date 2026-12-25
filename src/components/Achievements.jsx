import './Achievements.css';
import useReveal from '../hooks/useReveal';

const featuredCertifications = [
  {
    index: '01',
    badge: 'GOLD · 96%',
    badgeTone: 'accent',
    title: 'Software Programmer – Java',
    issuer: 'FutureSkills Prime / NASSCOM',
    date: 'Apr 2026',
    meta: 'ID FSP/2026/4/10283788',
  },
  {
    index: '02',
    badge: 'GOLD · 88.25%',
    badgeTone: 'accent',
    title: 'Cybersecurity Analysis & Design',
    issuer: 'FutureSkills Prime / NASSCOM',
    date: 'Jun 2024',
    meta: 'ID FSP/2024/6/10173649',
  },
  {
    index: '03',
    badge: 'CERTIFIED',
    badgeTone: 'accent',
    title: 'OCI AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Jul 2024',
    meta: 'ID 312739460OCI23AIFCA',
  },
  {
    index: '04',
    badge: 'ELITE · 60%',
    badgeTone: 'subtle',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur / SWAYAM',
    date: 'Jan–Apr 2026',
    meta: '12-week course · 4 credits',
  },
  {
    index: '05',
    badge: 'ELITE · 63%',
    badgeTone: 'subtle',
    title: 'Technical Communication for Engineers',
    issuer: 'NPTEL · IIT Roorkee / SWAYAM',
    date: 'Jul–Aug 2026',
    meta: '4-week course · 2 credits',
  },
  {
    index: '06',
    badge: 'COMPLETED',
    badgeTone: 'subtle',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    date: 'Oct 2026',
    meta: 'Cloud fundamentals · AWS Skill Builder',
  },
];

const additionalCredentials = [
  {
    issuer: 'HackerRank',
    date: 'Dec 2026',
    title: 'Java (Basic) Skill Certification',
    meta: 'ID ACC2940B0858',
  },
  {
    issuer: 'HackerRank',
    date: 'Dec 2026',
    title: 'SQL (Basic) Skill Certification',
    meta: 'ID 3D6338B3202F',
  },
  {
    issuer: 'Microsoft · AICTE',
    date: 'May–Jun 2025',
    title: 'AI Azure Virtual Internship',
    meta: 'Edunet Foundation · 4 weeks',
  },
  {
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    title: 'Getting Started with Cybersecurity',
    meta: 'Verified Credly badge',
  },
  {
    issuer: 'Deloitte · Forage',
    date: 'Jul 2025',
    title: 'Data Analytics Job Simulation',
    meta: 'Data analysis & forensic tech',
  },
  {
    issuer: 'Udemy',
    date: 'Jun 2025',
    title: 'Unreal Engine Blueprint Game Developer',
    meta: '10.5 total hours',
  },
  {
    issuer: 'be10X',
    date: 'Jun 2025',
    title: 'AI Tools & ChatGPT Workshop',
    meta: 'Productivity & AI workflows',
  },
  {
    issuer: 'Cisco NetAcad',
    date: 'Jun 2024',
    title: 'Introduction to Cybersecurity',
    meta: 'Verified badge · NASSCOM',
  },
  {
    issuer: 'Accenture · FSP',
    date: 'Jun 2024',
    title: 'Acquiring Data (Level 1 – AI ASCEND)',
    meta: 'ID FSP/2024/7/6947757',
  },
];

const achievements = [
  {
    roman: 'I',
    title: 'ICISESSC-2026 Paper Presentation',
    detail: 'Presented "Crack Detection in Concrete Structures Using Ultrasonic Sensors" at IILM University, Greater Noida (IEEE UP Section, Apr 2026).',
  },
  {
    roman: 'II',
    title: 'Three Completed Internships',
    detail: 'Hands-on experience across Game Development (Monolith Technologies), AI Azure (Microsoft / AICTE), and Web Development (CodeBind Technologies).',
  },
  {
    roman: 'III',
    title: 'THREX Hackathon — 1% Club',
    detail: 'Participated in the THREX Hackathon (Feb 2026 · Gritscape, ZOHO & MediaTrix), recognized for innovation and collaboration.',
  },
];

const Achievements = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="achievements" className={`section section--cream${isVisible ? ' is-visible' : ''}`} data-reveal ref={ref}>
      <div className="container">
        <div className="sec-label">06 — RECOGNITION</div>

        <div className="recognition-groups">
          <div className="recognition-group">
            <div className="recognition-header">
              <h2 className="recognition-heading section-title">Certifications</h2>
              <span className="recognition-count caption">
                {featuredCertifications.length + additionalCredentials.length} Verified Credentials
              </span>
            </div>

            <div className="cert-grid">
              {featuredCertifications.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-index">{cert.index}</span>
                    <span className={`cert-badge cert-badge--${cert.badgeTone}`}>
                      {cert.badge}
                    </span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">
                    {cert.issuer} <span className="cert-dot" aria-hidden="true">·</span> <span className="cert-date">{cert.date}</span>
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
                <span className="cred-strip-count caption">{additionalCredentials.length} Credentials</span>
              </div>
              <div className="cred-grid">
                {additionalCredentials.map((cred) => (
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
              {achievements.map((item) => (
                <article key={item.title} className="ach-card">
                  <span className="ach-roman">{item.roman}</span>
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
