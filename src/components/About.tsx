import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { profile } = portfolioData;

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">01</span>
            <span>About</span>
          </span>
          <h2 className="section-title">Commerce Foundations, Financial Consulting &amp; Strategy</h2>
          <p className="section-subtitle">
            Academic perspective, strategic mindset, and commitment to continuous corporate learning.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            {profile.summary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="skill-tags" style={{ paddingTop: 'var(--space-2)' }}>
              {profile.summary.focusPillars.map((pillar) => (
                <span key={pillar} className="pill-tag neu-raised-sm">
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <aside className="about-aside glass" aria-label="Profile snapshot">
            <h3 className="about-aside-title">At a Glance</h3>
            <ul className="fact-list">
              <li className="fact-row">
                <span className="fact-key">Current Degree</span>
                <span className="fact-val">MBA, LPU Phagwara</span>
              </li>
              <li className="fact-row">
                <span className="fact-key">Primary Focus</span>
                <span className="fact-val">Finance &amp; Consulting</span>
              </li>
              <li className="fact-row">
                <span className="fact-key">Undergraduate</span>
                <span className="fact-val">B.Com · 80%</span>
              </li>
              <li className="fact-row">
                <span className="fact-key">Senior Secondary</span>
                <span className="fact-val">93% · Spring Dale</span>
              </li>
              <li className="fact-row">
                <span className="fact-key">Location</span>
                <span className="fact-val">{profile.location}</span>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
