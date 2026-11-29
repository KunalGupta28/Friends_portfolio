import { BarChart3, Briefcase, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const iconMap = {
  tools: BarChart3,
  core: Users,
  domains: Briefcase,
} as const;

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">02</span>
            <span>Skills &amp; Tooling</span>
          </span>
          <h2 className="section-title">Analytical Platforms &amp; Core Capabilities</h2>
          <p className="section-subtitle">
            Organized directly from my CV tools summary, coursework, and project deliverables.
          </p>
        </div>

        <div className="skills-grid">
          {portfolioData.skills.map((group) => {
            const Icon = iconMap[group.id as keyof typeof iconMap] ?? BarChart3;
            return (
              <article key={group.id} className="skill-card glass">
                <div className="skill-card-head">
                  <span className="skill-icon-wrap neu-raised-sm" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="skill-card-title">{group.title}</h3>
                </div>
                <p className="skill-card-sub">{group.subtitle}</p>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag neu-raised-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
