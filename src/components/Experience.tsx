import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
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
            <span>Experience &amp; Credentials</span>
          </span>
          <h2 className="section-title">Industry Exposure, Certifications &amp; Education</h2>
          <p className="section-subtitle">
            Professional development, technical certifications, and academic progression.
          </p>
        </div>

        <div className="credentials-grid">
          <div>
            <h3 className="sub-block-title">Industry Exposure &amp; Development</h3>
            {portfolioData.experience.map((exp) => (
              <article key={exp.id} className="exp-card">
                <div className="exp-head">
                  <div>
                    <span className="pill-tag" style={{ marginBottom: '0.55rem' }}>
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
                    <span key={area} className="pill-tag">
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <div className="cert-list">
              <h3 className="sub-block-title" style={{ marginBottom: '0.25rem' }}>
                Certifications
              </h3>
              {portfolioData.certifications.map((cert) => (
                <article key={cert.id} className="cert-card">
                  <div>
                    <h4 className="cert-title">{cert.title}</h4>
                    <p className="cert-meta">
                      <Award size={12} style={{ display: 'inline', marginRight: '5px', verticalAlign: '-1px' }} />
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Verify
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span
                      className="link-placeholder-chip"
                      title="Placeholder: add credentialUrl in src/data/portfolio.ts"
                    >
                      Credential URL (Placeholder)
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="sub-block-title">Academic Timeline</h3>
            <div className="edu-timeline">
              {portfolioData.education.map((edu) => (
                <article key={edu.id} className="edu-card">
                  <div className="edu-top">
                    <h4 className="edu-degree">
                      <GraduationCap
                        size={16}
                        style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px', color: 'var(--accent-primary)' }}
                      />
                      {edu.degree}
                    </h4>
                    <span className="edu-period">{edu.period}</span>
                  </div>
                  <p className="edu-school">{edu.institution}</p>
                  {edu.score && <span className="edu-score">Score: {edu.score}</span>}
                </article>
              ))}
            </div>

            {portfolioData.achievementsNote.isPlaceholder && (
              <div className="placeholder-box" style={{ marginTop: 'var(--space-5)' }}>
                <span className="placeholder-badge">Placeholder</span>
                <span>
                  <strong>Achievements &amp; Awards:</strong>{' '}
                  {portfolioData.achievementsNote.message}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
