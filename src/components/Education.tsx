import { GraduationCap, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">05</span>
            <span>Education &amp; Achievements</span>
          </span>
          <h2 className="section-title">Academic Timeline &amp; Recognition</h2>
          <p className="section-subtitle">
            Academic progression in commerce and management alongside college and school achievements.
          </p>
        </div>

        <div className="credentials-grid">
          <div>
            <h3 className="sub-block-title">Academic Qualifications</h3>
            <div className="edu-timeline">
              {portfolioData.education.map((edu) => (
                <article key={edu.id} className="edu-card glass">
                  <div className="edu-top">
                    <h4 className="edu-degree">
                      <GraduationCap
                        size={16}
                        style={{
                          display: 'inline',
                          marginRight: '6px',
                          verticalAlign: '-2px',
                          color: 'var(--accent-primary)',
                        }}
                      />
                      {edu.degree}
                    </h4>
                    <span className="edu-period">{edu.period}</span>
                  </div>
                  <p className="edu-school">{edu.institution}</p>
                  <p className="edu-note">{edu.note}</p>
                  {edu.score && <span className="edu-score neu-raised-sm">Score: {edu.score}</span>}
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="sub-block-title">Achievements &amp; Honors</h3>
            <div className="achievement-list">
              {portfolioData.achievements.map((item) => (
                <article key={item.id} className="achievement-card glass">
                  <div className="achievement-head">
                    <span className="achievement-badge neu-raised-sm">
                      <Trophy size={13} />
                      {item.badge}
                    </span>
                    <span className="project-date">{item.context}</span>
                  </div>
                  <h4 className="achievement-title">{item.title}</h4>
                  <p className="achievement-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
