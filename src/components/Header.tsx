import { Download, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';

interface HeaderProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ activeSection, theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const navRef = useRef<HTMLElement | null>(null);
  const { profile, navLinks } = portfolioData;

  useLayoutEffect(() => {
    const updatePill = () => {
      const nav = navRef.current;
      if (!nav) return;
      const activeEl = nav.querySelector<HTMLElement>(`.nav-link[href="#${activeSection}"]`);
      if (!activeEl) return;
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill, { passive: true });
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSection]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label={`${profile.name} — Back to top`}>
          <span className="brand-monogram" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand-text">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">{profile.headerRole}</span>
          </span>
        </a>

        <nav ref={navRef} className="nav-links" aria-label="Primary navigation">
          <span
            className={`nav-active-pill ${pillStyle.ready ? 'is-ready' : ''}`}
            aria-hidden="true"
            style={{
              transform: `translateX(${pillStyle.left}px)`,
              width: `${pillStyle.width}px`,
            }}
          />
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn neu-raised neu-interactive"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <a
            href={profile.cvDownloadUrl}
            download={profile.cvFileName}
            className="btn btn-primary btn-sm header-cv-btn"
          >
            <Download size={14} />
            Download CV
          </a>

          <button
            type="button"
            className="icon-btn neu-raised neu-interactive mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-nav-list">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`mobile-nav-link neu-raised neu-interactive ${activeSection === link.id ? 'is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>

          <a
            href={profile.cvDownloadUrl}
            download={profile.cvFileName}
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => setMobileOpen(false)}
          >
            <Download size={16} />
            Download CV (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
