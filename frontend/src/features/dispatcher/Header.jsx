import { useEffect, useState } from 'react';
import { Bell, CheckCheck, ChevronDown, Menu, Moon, Sun, UserCheck } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';
import { IconButton } from '../../components/ui/IconButton.jsx';
import { useSimulation } from '../simulation/SimulationContext.jsx';

export function Header({ onOpenMobileNav, title = 'Dispatcher Command Center', subtitle }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { notifications, markAllNotificationsRead, activeRole, setActiveRole } = useSimulation();
  const [now, setNow] = useState(() => new Date());
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const formattedTime = now.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const isHospitalRole = activeRole === 'hospital_coordinator';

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
              onClick={() => setNotifOpen((prev) => !prev)}
              label="View simulated notifications"
              icon={<Bell size={18} aria-hidden="true" />}
            />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} unread notifications`}
                className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-critical)] px-1 text-[10px] font-bold text-white"
              >
                {unreadCount}
              </span>
            )}

            {notifOpen && (
              <div
                role="region"
                aria-label="Simulated notifications"
                className="absolute right-0 mt-2 w-80 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-lg z-[var(--z-popover)]"
              >
                <div className="mb-2 flex items-center justify-between border-b border-[var(--color-border)] pb-2">
                  <span className="text-xs font-bold text-[var(--color-text)]">
                    Simulated Notifications ({notifications.length})
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      <CheckCheck size={12} aria-hidden="true" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-64 space-y-2 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs text-[var(--color-text-muted)]">
                      No notifications yet.
                    </p>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-[var(--radius-md)] border p-2 text-xs ${
                          n.read
                            ? 'border-[var(--color-border)] bg-[var(--color-surface-secondary)]/40'
                            : 'border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)]'
                        }`}
                      >
                        <p className="font-semibold text-[var(--color-text)]">{n.title}</p>
                        <p className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setActiveRole(isHospitalRole ? 'dispatcher' : 'hospital_coordinator')}
            title="Switch simulated demo role (Dispatcher / Hospital Coordinator)"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/70 py-1 pl-1.5 pr-3 text-left transition hover:border-[var(--color-primary)]/40"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white ${
                isHospitalRole ? 'bg-[#1D4ED8]' : 'bg-[#0F766E]'
              }`}
            >
              {isHospitalRole ? <UserCheck size={14} aria-hidden="true" /> : 'DS'}
            </span>
            <span className="text-[length:var(--text-small)] font-medium text-[var(--color-text)]">
              {isHospitalRole ? 'Hospital Coord (Demo)' : 'Dispatcher'}
            </span>
            <ChevronDown size={14} aria-hidden="true" className="text-[var(--color-text-muted)]" />
          </button>
        </div>
      </div>
    </header>
  );
}
