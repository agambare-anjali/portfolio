import { navLinks, profile } from '../data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.role}</p>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <p className="footer__copy">
          © {year} {profile.name}. Built with React, TypeScript and Vite.
        </p>
      </div>
    </footer>
  )
}
