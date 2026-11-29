import { portfolioData } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { profile, navLinks } = portfolioData;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {CURRENT_YEAR} {profile.name} · {profile.location}
        </span>

        <nav className="footer-links" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
          <a href={profile.cvDownloadUrl} download={profile.cvFileName}>
            Resume PDF
          </a>
        </nav>
      </div>
    </footer>
  );
}
