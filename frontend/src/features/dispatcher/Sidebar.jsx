import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Ambulance,
  BarChart3,
  Box,
  Building2,
  ClipboardList,
  Info,
  LayoutGrid,
  Plus,
  Settings,
  X,
} from 'lucide-react';
import { useSimulation } from '../simulation/SimulationContext.jsx';
import { fadeVariants, sidebarVariants } from '../../utils/motion.js';
import { IconButton } from '../../components/ui/IconButton.jsx';

const PRIMARY_NAV = [
  { to: '/app/command-center', label: 'Command Center', Icon: LayoutGrid },
  { to: '/app/new-emergency', label: 'New Emergency', Icon: Plus },
  { to: '/app/active-cases', label: 'Active Cases', Icon: ClipboardList, showCaseBadge: true },
  { to: '/app/hospitals', label: 'Hospitals', Icon: Building2 },
  { to: '/app/ambulances', label: 'Ambulances', Icon: Ambulance },
  { to: '/app/digital-twin', label: 'Digital Twin', Icon: Box },
  { to: '/app/analytics', label: 'Analytics', Icon: BarChart3 },
];

const SECONDARY_NAV = [
  { to: '/app/how-it-works', label: 'How It Works', Icon: Info },
  { to: '/app/settings', label: 'Settings', Icon: Settings },
];

function SidebarContent({ onNavigate }) {
  const { kpis } = useSimulation();

  const linkClass = ({ isActive }) =>
    `cr-touch-target flex items-center justify-between gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-[length:var(--text-small)] font-medium transition-colors duration-150 ${
      isActive
        ? 'bg-[#0F766E] text-white shadow-[var(--shadow-sm)]'
        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text)]'
    }`;

  return (
    <div className="flex h-full flex-col justify-between bg-[var(--color-surface)] border-r border-[var(--color-border)] p-4">
      <div>
        {/* Brand Header */}
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-[var(--radius-md)] px-1 py-1"
        >
          <svg
            width="32"
            height="32"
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
          <div className="min-w-0">
            <span className="block text-[1.0625rem] font-bold leading-tight text-[var(--color-text)]">
              CareRoute <span className="text-[var(--color-primary)]">AI</span>
            </span>
            <span className="block truncate text-[10px] text-[var(--color-text-muted)]">
              Intelligent Emergency Coordination
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <nav aria-label="Dispatcher navigation" className="mt-5 space-y-1">
          {PRIMARY_NAV.map(({ to, label, Icon, showCaseBadge }) => (
            <NavLink key={to} to={to} onClick={onNavigate} className={linkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon size={17} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{label}</span>
                  </span>
                  {showCaseBadge && (
                    <span
                      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                        isActive
                          ? 'bg-white text-[#0F766E]'
                          : 'bg-[var(--color-critical)] text-white'
                      }`}
                    >
                      {kpis.activeEmergencies}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="my-4 border-t border-[var(--color-border)]" />

        {/* Secondary Navigation */}
        <nav aria-label="System navigation" className="space-y-1">
          {SECONDARY_NAV.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} onClick={onNavigate} className={linkClass}>
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon size={17} aria-hidden="true" className="shrink-0" />
                <span className="truncate">{label}</span>
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Mumbai Network Status */}
      <div className="pt-4">
        <div aria-hidden="true" className="mb-2 flex justify-center opacity-25">
          <svg width="160" height="46" viewBox="0 0 240 68" fill="none">
            <path
              d="M12 64h216M26 64V44h16v20M50 64V36h18v28M172 64V40h16v24M196 64V34h18v30"
              stroke="var(--color-text-muted)"
              strokeWidth="1.5"
            />
            <path
              d="M92 64V24h56v40M104 24v-8h32v8M111 64V42a9 9 0 0 1 18 0v22"
              stroke="var(--color-primary)"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/70 px-3 py-2.5 text-center">
          <p className="text-[length:var(--text-caption)] font-semibold text-[var(--color-text)]">
            Mumbai Emergency Network
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-success)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" aria-hidden="true" />
            <span>Simulation Active</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-0 h-dvh">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[var(--z-drawer)] lg:hidden flex">
            <motion.div
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={onCloseMobile}
              aria-hidden="true"
              className="fixed inset-0 bg-slate-950/50"
            />
            <motion.aside
              aria-label="Mobile navigation drawer"
              variants={sidebarVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative z-10 w-72 max-w-[85vw] h-full"
            >
              <div className="absolute right-2 top-3 z-20">
                <IconButton
                  onClick={onCloseMobile}
                  label="Close sidebar"
                  variant="ghost"
                  icon={<X size={18} aria-hidden="true" />}
                />
              </div>
              <SidebarContent onNavigate={onCloseMobile} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
