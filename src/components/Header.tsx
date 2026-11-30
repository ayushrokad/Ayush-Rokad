import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Résumé', href: '/Ayush_Rokad_Resume.pdf', external: true },
];

export function Header() {
  return (
    <header className="site-shell site-header">
      <div className="header-main">
        <Link className="brand" href="#home">Ayush Rokad</Link>
        <div className="social-links" aria-label="Social profiles">
          <a href="https://github.com/ayushrokad" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} strokeWidth={2} />
          </a>
          <a href="https://www.linkedin.com/in/ayushrokad/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} strokeWidth={2} />
          </a>
        </div>
      </div>
      <nav className="primary-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
