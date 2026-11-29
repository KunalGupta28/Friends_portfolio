import { ArrowUpRight, ExternalLink, FolderGit2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

function ProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="project-links">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary btn-sm"
        >
          <FolderGit2 size={14} />
          GitHub
        </a>
      ) : (
        <span
          className="link-placeholder-chip"
          title="Placeholder: add githubUrl in src/data/portfolio.ts"
        >
          <FolderGit2 size={13} />
          GitHub (Placeholder)
        </span>
      )}

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary btn-sm"
        >
          <ExternalLink size={14} />
          Live Link
        </a>
      ) : (
        <span
          className="link-placeholder-chip"
          title="Placeholder: add liveUrl in src/data/portfolio.ts"
        >
          <ExternalLink size={13} />
          Live Demo (Placeholder)
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProject = portfolioData.projects.find((p) => p.featured);
  const secondaryProjects = portfolioData.projects.filter((p) => !p.featured);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">03</span>
            <span>Projects</span>
          </span>
          <h2 className="section-title">Selected Academic &amp; Analytical Work</h2>
          <p className="section-subtitle">
            Three applied projects across brand building, business intelligence, and corporate finance.
          </p>
        </div>

        <div className="projects-stack">
          {featuredProject && (
            <article className="project-card is-featured">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div className="project-meta-row">
                  <span className="project-category">
                    Featured · {featuredProject.category}
                  </span>
                  <span className="project-date">
                    {featuredProject.organization} · {featuredProject.date}
                  </span>
                </div>

                <h3 className="project-title">{featuredProject.title}</h3>
                <p className="project-desc">{featuredProject.shortDescription}</p>

                <div className="skill-tags">
                  {featuredProject.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <ProjectLinks project={featuredProject} />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedProject(featuredProject)}
                  >
                    Case Study
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              <div className="project-metric-box">
                {featuredProject.highlightMetric && (
                  <span className="project-metric-pill">{featuredProject.highlightMetric}</span>
                )}
                <ul className="project-bullets">
                  {featuredProject.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          )}

          <div className="projects-secondary-grid">
            {secondaryProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                  <span className="project-date">
                    {project.organization} · {project.date}
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                {project.highlightMetric && (
                  <span className="project-metric-pill">{project.highlightMetric}</span>
                )}

                <p className="project-desc">{project.shortDescription}</p>

                <div className="skill-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <ProjectLinks project={project} />
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    Details
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-dialog">
            <div className="modal-header">
              <div>
                <span className="project-category">{selectedProject.category}</span>
                <h3 id="modal-project-title" className="project-title" style={{ marginTop: '0.35rem' }}>
                  {selectedProject.title}
                </h3>
                <span className="project-date">
                  {selectedProject.organization} · {selectedProject.date}
                </span>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            {selectedProject.highlightMetric && (
              <span className="project-metric-pill">{selectedProject.highlightMetric}</span>
            )}

            <p className="project-desc">{selectedProject.shortDescription}</p>

            <div>
              <h4 className="sub-block-title" style={{ marginBottom: '0.6rem' }}>
                Key Outcomes &amp; Deliverables (CV)
              </h4>
              <ul className="project-bullets">
                {selectedProject.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="skill-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="pill-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-footer">
              <ProjectLinks project={selectedProject} />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
