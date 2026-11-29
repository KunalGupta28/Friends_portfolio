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
          <h2 className="section-title">Commerce Foundations, Quantitative Analysis &amp; Brand Execution</h2>
          <p className="section-subtitle">
            Academic background and analytical focus documented strictly from my CV.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            {profile.summary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {profile.summary.isPlaceholder && (
              <div className="placeholder-box" role="note" aria-label="Editable summary placeholder">
                <span className="placeholder-badge">Placeholder</span>
                <span>
                  {profile.summary.careerFocusPlaceholder} — update{' '}
                  <code>profile.summary</code> in <code>src/data/portfolio.ts</code>.
                </span>
              </div>
            )}
          </div>

          <aside className="about-aside" aria-label="Profile snapshot">
            <h3 className="about-aside-title">At a Glance</h3>
            <ul className="fact-list">
              <li className="fact-row">
                <span className="fact-key">Current Degree</span>
                <span className="fact-val">MBA, LPU Phagwara</span>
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
                <span className="fact-key">Primary Tools</span>
                <span className="fact-val">Power BI, Tableau, Excel</span>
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
