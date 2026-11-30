import { Award, Briefcase, Compass, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">04</span>
            <span>Experience &amp; Certifications</span>
          </span>
          <h2 className="section-title">Industry Exposure &amp; Professional Development</h2>
          <p className="section-subtitle">
            Corporate learning programs and certifications preparing me for financial consulting and strategy roles.
          </p>
        </div>

        <div className="credentials-grid">
          <div className="cert-column">
            <h3 className="sub-block-title" style={{ marginBottom: 0 }}>
              Industry Exposure
            </h3>
            {portfolioData.experience.map((exp) => (
              <article key={exp.id} className="exp-card glass">
                <div className="exp-head">
                  <div>
                    <span className="pill-tag neu-raised-sm" style={{ marginBottom: '0.55rem' }}>
                      <Briefcase size={13} />
                      {exp.type}
                    </span>
                    <h4 className="exp-title">{exp.title}</h4>
                    <p className="exp-org">{exp.organization}</p>
                  </div>
                  <span className="project-date">{exp.date}</span>
                </div>

                <ul className="project-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="skill-tags">
                  {exp.focusAreas.map((area) => (
                    <span key={area} className="pill-tag neu-raised-sm">
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <article className="mba-note-card glass-subtle">
              <div className="skill-card-head">
                <span className="skill-icon-wrap neu-raised-sm" aria-hidden="true">
                  <Compass size={18} />
                </span>
                <h4 className="skill-card-title" style={{ fontSize: 'var(--text-base)' }}>
                  Professional Approach
                </h4>
              </div>
              <p className="project-desc">
                As an MBA student transitioning from Commerce into consulting and corporate finance, I value structured thinking, thorough preparation, and clear collaboration across diverse teams.
              </p>
            </article>
          </div>

          <div className="cert-column">
            <h3 className="sub-block-title" style={{ marginBottom: 0 }}>
              Certifications
            </h3>
            <div className="cert-list" style={{ marginTop: 0 }}>
              {portfolioData.certifications.map((cert) => (
                <article key={cert.id} className="cert-card-rich glass">
                  <div className="cert-card-top">
                    <h4 className="cert-title">{cert.title}</h4>
                    <span className="project-date">{cert.date}</span>
                  </div>
                  <p className="cert-meta">
                    <Award
                      size={12}
                      style={{ display: 'inline', marginRight: '5px', verticalAlign: '-1px' }}
                    />
                    {cert.issuer}
                  </p>
                  <p className="cert-summary">{cert.summary}</p>
                  {cert.credentialUrl && (
                    <div className="cert-card-actions">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        View Certificate
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
