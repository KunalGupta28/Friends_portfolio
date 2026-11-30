import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LinkedInIcon } from './Icons';
import { portfolioData } from '../data/portfolio';

const FOCUS_PHRASES = [
  'Finance & Consulting',
  'Financial Analysis',
  'Business Strategy',
  'Business Research',
] as const;

function useTypewriter(phrases: readonly string[]) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const currentPhrase = phrases[phraseIndex] ?? '';
    let delay = isDeleting ? 34 : 58;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = 1900;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((i) => (i + 1) % phrases.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phrases, phraseIndex, charCount, isDeleting]);

  const current = phrases[phraseIndex] ?? '';
  return current.slice(0, charCount);
}

export function Hero() {
  const { profile } = portfolioData;
  const typedFocus = useTypewriter(FOCUS_PHRASES);

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-status neu-raised-sm">
              <span className="status-dot" aria-hidden="true" />
              <span>MBA Candidate · Lovely Professional University</span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-subtitle" aria-label={profile.headline}>
              <span>MBA Candidate · </span>
              <span className="hero-typed-wrap">
                <span className="hero-typed-text">{typedFocus}</span>
                <span className="hero-typed-cursor" aria-hidden="true" />
              </span>
            </p>
            <p className="hero-intro">{profile.heroIntro}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
                <ArrowRight size={16} />
              </a>
              <a
                href={profile.cvDownloadUrl}
                download={profile.cvFileName}
                className="btn btn-secondary"
              >
                <Download size={16} />
                Download CV
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in Touch
              </a>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item neu-raised-sm">
                <MapPin size={15} />
                {profile.location}
              </span>
              <span className="hero-meta-item neu-raised-sm">
                <Mail size={15} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </span>
              <span className="hero-meta-item neu-raised-sm">
                <LinkedInIcon size={15} />
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn Profile
                </a>
              </span>
            </div>
          </div>

          <aside className="portrait-card glass" aria-label="Profile card">
            <div className="portrait-stage">
              <div className="portrait-orbit" aria-hidden="true" />
              <div className="portrait-frame neu-inset">
                <picture>
                  <source srcSet={profile.photo.webp} type="image/webp" />
                  <img
                    src={profile.photo.fallback}
                    alt={profile.photo.alt}
                    width={800}
                    height={800}
                  />
                </picture>
              </div>
            </div>
            <div className="portrait-caption">
              <span className="portrait-caption-title">{profile.name}</span>
              <span className="portrait-caption-sub">
                MBA (Aug 2026 – Present) · B.Com (80%)
              </span>
              <div className="portrait-caption-meta">
                <span>{profile.location}</span>
                <span>LPU · Phagwara</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="highlights-strip" aria-label="Selected CV highlights">
          {profile.highlights.map((item, idx) => (
            <div
              key={item.label}
              className="highlight-card glass"
              style={{ '--float-delay': `${idx * 0.85}s` } as React.CSSProperties}
            >
              <div className="highlight-value">{item.value}</div>
              <div className="highlight-label">{item.label}</div>
              <div className="highlight-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
