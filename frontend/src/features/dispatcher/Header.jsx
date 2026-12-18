import { useEffect, useState } from 'react';
import { Bell, ChevronDown, Menu, Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '../../hooks/useTheme.jsx';
import { IconButton } from '../../components/ui/IconButton.jsx';

export function Header({ onOpenMobileNav, title = 'Dispatcher Command Center', subtitle }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedTime = now.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <IconButton
            className="lg:hidden shrink-0"
            onClick={onOpenMobileNav}
            label="Open navigation sidebar"
            icon={<Menu size={18} aria-hidden="true" />}
          />
          <div className="min-w-0">
            <h1 className="truncate text-[length:var(--text-page-title)] font-bold leading-tight text-[var(--color-text)]">
              {title}
            </h1>
            <p className="truncate text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
              {subtitle || 'Simulated emergency coordination across Mumbai & MMR (Demo Mode)'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-success)]/30 bg-[var(--color-success-soft)] px-3 py-1 text-[length:var(--text-caption)] font-semibold text-[var(--color-success)]"
            title="All data shown is synthetic demonstration data"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" aria-hidden="true" />
            <span>Simulation Mode</span>
          </span>

          <span className="hidden xl:inline-block text-[length:var(--text-caption)] font-medium text-[var(--color-text-secondary)]">
            {formattedTime}
          </span>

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

          <div className="relative">
            <IconButton
              onClick={() =>
                toast.info(
                  'ER-1042 (Cardiac Emergency) en route to KEM Hospital — simulated alert.'
                )
              }
              label="View simulated notifications"
              icon={<Bell size={18} aria-hidden="true" />}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--color-critical)]"
            />
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/70 py-1 pl-1.5 pr-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F766E] text-xs font-bold text-white">
              DS
            </span>
            <span className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]">
              Dispatcher
            </span>
            <ChevronDown size={14} aria-hidden="true" className="text-[var(--color-text-muted)]" />
          </div>
        </div>
      </div>
    </header>
  );
}
