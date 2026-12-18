import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';
import { expandVariants } from '../../utils/motion.js';
import { Button } from '../../components/ui/Button.jsx';
import { IconButton } from '../../components/ui/IconButton.jsx';

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'CARE Engine', href: '#care-engine' },
];

export function BrandLogo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 rounded-[var(--radius-md)] focus-visible:outline-none"
      aria-label="CareRoute AI home"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 3C10.477 3 6 7.477 6 13c0 6.84 7.77 13.73 9.4 15.1a.93.93 0 0 0 1.2 0C18.23 26.73 26 19.84 26 13c0-5.523-4.477-10-10-10Z"
          stroke="var(--color-primary)"
          strokeWidth="2.2"
          fill="var(--color-primary-soft)"
        />
        <path
          d="M9.5 13.5h3.2l1.6-3.2 2.4 6.2 1.8-3.8 1.2.8h2.8"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.125rem] font-semibold tracking-tight text-[var(--color-text)]">
        CareRoute <span className="text-[var(--color-primary)]">AI</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (event, href) => {
    if (href.startsWith('#')) {
      event.preventDefault();
      setMobileMenuOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
      <div className="cr-container flex h-16 items-center justify-between gap-4">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-[length:var(--text-small)] font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)] rounded-[var(--radius-sm)] px-1.5 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <IconButton
            onClick={toggleTheme}
            label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
            icon={
              resolvedTheme === 'dark' ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )
            }
          />

          <Link to="/login" className="hidden md:inline-flex">
            <Button variant="primary" size="md">
              Sign in
            </Button>
          </Link>

          <IconButton
            className="md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            icon={
              mobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )
            }
          />
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            variants={expandVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-sm)]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="cr-touch-target flex items-center rounded-[var(--radius-md)] px-3 text-[length:var(--text-body)] font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)]"
                >
                  {item.label}
                </a>
              ))}
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="mt-2 block">
                <Button variant="primary" className="w-full">
                  Sign in
                </Button>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
