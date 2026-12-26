import { useState } from 'react';
import { PROJECTS, SITE } from '../data/portfolio';
import useReveal from '../hooks/useReveal';
import './Work.css';

const Work = () => {
  const { ref, isVisible } = useReveal();
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id);

  const toggleProject = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="work"
      className={`section section--dark${isVisible ? ' is-visible' : ''}`}
      data-reveal
      ref={ref}
    >
      <div className="container">
        <div className="sec-label light">03 — PROJECTS</div>

        <div className="work-layout">
          <div className="work-sidebar">
            <h2 className="work-title section-title">
              Selected <span className="text-orange">Projects.</span>
            </h2>
            <p className="work-intro body-text">
              Systems spanning IoT diagnostics, normalized relational databases, and full-stack web
              development. Select any project to inspect its architecture and verified contribution.
            </p>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="work-github-link button-text"
            >
              Browse GitHub Profile <span className="arr" aria-hidden="true">&#x2197;</span>
            </a>
          </div>

          <div className="work-list">
            {PROJECTS.map((project) => {
              const isOpen = expandedId === project.id;
              const panelId = `project-panel-${project.id}`;
              return (
                <article
                  key={project.id}
                  className={`work-card${isOpen ? ' is-open' : ''}`}
                >
                  <div className="work-card-head">
                    <span className="work-index">{project.index}</span>
                    <span className="work-context caption">{project.context}</span>
                  </div>

                  <h3 className="work-card-title">{project.title}</h3>
                  <p className="work-card-summary body-text">{project.summary}</p>

                  <ul className="work-stack" aria-label={`Technologies used in ${project.title}`}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="work-chip caption">{tech}</li>
                    ))}
                  </ul>

                  <div className="work-actions">
                    <button
                      type="button"
                      className="work-toggle button-text"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleProject(project.id)}
                    >
                      <span>{isOpen ? 'Hide Technical Details' : 'View Technical Details'}</span>
                      <span className="work-toggle-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-link work-link--primary button-text"
                        aria-label={`Live demo for ${project.title}`}
                      >
                        Live Demo <span className="arr" aria-hidden="true">&#x2197;</span>
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-link button-text"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        GitHub <span className="arr" aria-hidden="true">&#x2197;</span>
                      </a>
                    )}
                  </div>

                  {isOpen && (
                    <div id={panelId} className="work-details">
                      <ol className="work-pipeline" aria-label={`${project.title} architecture pipeline`}>
                        {project.pipeline.map((step) => (
                          <li key={step.stage} className="work-stage">
                            <span className="work-stage-num caption">{step.stage}</span>
                            <span className="work-stage-label">{step.label}</span>
                            <span className="work-stage-note caption">{step.note}</span>
                          </li>
                        ))}
                      </ol>

                      <dl className="work-specs">
                        <div className="work-spec">
                          <dt className="caption">Problem</dt>
                          <dd>{project.details.problem}</dd>
                        </div>
                        <div className="work-spec">
                          <dt className="caption">Objective</dt>
                          <dd>{project.details.objective}</dd>
                        </div>
                        <div className="work-spec">
                          <dt className="caption">Architecture</dt>
                          <dd>{project.details.architecture}</dd>
                        </div>
                        <div className="work-spec">
                          <dt className="caption">Contribution</dt>
                          <dd>{project.details.contribution}</dd>
                        </div>
                        <div className="work-spec work-spec--wide">
                          <dt className="caption">Outcome &amp; Context</dt>
                          <dd>{project.details.outcome}</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
