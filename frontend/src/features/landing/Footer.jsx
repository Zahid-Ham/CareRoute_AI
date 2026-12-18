import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { BrandLogo } from './Navbar.jsx';

const FOOTER_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'CARE Engine', href: '#care-engine' },
];

export function Footer() {
  const handleAnchor = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-8">
      <div className="cr-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <BrandLogo />
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)] max-w-xs">
            Predictive emergency care orchestration for faster, appropriate treatment.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="text-[length:var(--text-small)] font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/demo"
            className="text-[length:var(--text-small)] font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
          >
            Demo
          </Link>
        </nav>

        <div className="flex items-center gap-2 text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
          <Code2 size={16} aria-hidden="true" className="shrink-0 text-[var(--color-primary)]" />
          <div>
            <p className="font-semibold text-[var(--color-text)]">Hackathon Prototype</p>
            <p>Simulated data · For demonstration only</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
