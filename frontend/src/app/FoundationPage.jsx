import { useState } from 'react';
import { motion } from 'motion/react';
import { Moon, RefreshCw, ShieldAlert, Sun } from 'lucide-react';
import { toast } from 'sonner';
import { env } from '../config/env.js';
import { useTheme } from '../hooks/useTheme.jsx';
import { useBackendHealth } from '../hooks/useBackendHealth.js';
import { pageVariants } from '../utils/motion.js';
import { ConnectionStatus } from '../components/common/ConnectionStatus.jsx';
import { Button } from '../components/ui/Button.jsx';
import { IconButton } from '../components/ui/IconButton.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Select } from '../components/ui/Select.jsx';
import { StatusIndicator } from '../components/ui/StatusIndicator.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Tooltip } from '../components/ui/Tooltip.jsx';
import { EmptyState } from '../components/feedback/EmptyState.jsx';
import { ErrorState } from '../components/feedback/ErrorState.jsx';

export function FoundationPage() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const { state: healthState, data: healthData, error: healthError, refresh } = useBackendHealth();
  const [modalOpen, setModalOpen] = useState(false);
  const [sampleInput, setSampleInput] = useState('');

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-dvh bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="cr-container flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold text-sm">
              CR
            </div>
            <div>
              <h1 className="text-[length:var(--text-component-title)] font-semibold leading-tight">
                {env.appName}
              </h1>
              <p className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
                Phase 00 Foundation — Temporary Development Verification Interface
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <StatusIndicator tone="info" label="Dev Verification Only" />
            <Tooltip content={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}>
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
            </Tooltip>
          </div>
        </div>
      </header>

      <main className="cr-container py-6 space-y-6">
        <section
          aria-label="Prototype notice"
          className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-primary-soft)] p-4"
        >
          <ShieldAlert
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
          />
          <p className="text-[length:var(--text-small)] text-[var(--color-text)]">
            <strong>Temporary Foundation Verification Page:</strong> Product landing pages,
            authentication, dashboards, and CARE Engine workflows are not implemented in Phase 00.
            This interface verifies design tokens, theme switching, shared UI primitives, and live
            backend health connectivity.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section
            aria-labelledby="backend-status-heading"
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="backend-status-heading"
                className="text-[length:var(--text-section-title)] font-semibold"
              >
                Backend Connectivity
              </h2>
              <Button
                variant="secondary"
                size="sm"
                onClick={refresh}
                loading={healthState === 'checking'}
              >
                <RefreshCw size={14} aria-hidden="true" />
                <span>Check Health</span>
              </Button>
            </div>

            <div className="mt-4">
              <ConnectionStatus
                state={healthState}
                detail={
                  healthData
                    ? `${healthData.app_name} v${healthData.version} (${healthData.environment})`
                    : undefined
                }
              />
            </div>

            {healthState === 'checking' && (
              <div className="mt-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            )}

            {healthState === 'disconnected' && (
              <div className="mt-4">
                <ErrorState
                  title="Backend service unreachable"
                  description={
                    healthError?.message || 'Start the FastAPI backend to verify live connectivity.'
                  }
                  onRetry={refresh}
                />
              </div>
            )}

            {healthData && (
              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-[var(--radius-md)] bg-[var(--color-surface-secondary)] p-3 text-[length:var(--text-small)]">
                <div>
                  <dt className="text-[var(--color-text-muted)]">Status</dt>
                  <dd className="font-medium">{healthData.status}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-muted)]">Environment</dt>
                  <dd className="font-medium">{healthData.environment}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[var(--color-text-muted)]">UTC Timestamp</dt>
                  <dd className="font-mono text-[length:var(--text-caption)]">
                    {healthData.timestamp}
                  </dd>
                </div>
              </dl>
            )}
          </section>

          <section
            aria-labelledby="theme-controls-heading"
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
          >
            <h2
              id="theme-controls-heading"
              className="text-[length:var(--text-section-title)] font-semibold"
            >
              Theme &amp; Foundation Controls
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
              Active preference: <strong className="text-[var(--color-text)]">{theme}</strong>{' '}
              (resolved: <strong className="text-[var(--color-text)]">{resolvedTheme}</strong>)
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Select
                label="Theme Mode"
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
                options={[
                  { value: 'light', label: 'Light (Default)' },
                  { value: 'dark', label: 'Dark' },
                  { value: 'system', label: 'System Preference' },
                ]}
              />
              <Input
                label="Sample Input"
                placeholder="Type to verify focus & tokens"
                value={sampleInput}
                onChange={(event) => setSampleInput(event.target.value)}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Open Accessible Dialog
              </Button>
              <Button
                variant="secondary"
                onClick={() => toast.success('Sonner toast notifications are active.')}
              >
                Trigger Toast
              </Button>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="component-states-heading"
          className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
        >
          <h2
            id="component-states-heading"
            className="text-[length:var(--text-section-title)] font-semibold"
          >
            Shared Component States
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusIndicator tone="success" label="Operational" />
            <StatusIndicator tone="warning" label="Aging / Degraded" />
            <StatusIndicator tone="critical" label="Critical" />
            <StatusIndicator tone="info" label="Informational" />
            <StatusIndicator tone="neutral" label="Neutral" />
          </div>
          <div className="mt-4">
            <EmptyState
              title="No feature slices mounted yet"
              description="Role-specific workspaces will be added incrementally starting in Phase 01."
            />
          </div>
        </section>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Accessible Foundation Dialog"
        description="Press Escape or click Close to test focus restoration."
        footer={
          <Button variant="primary" onClick={() => setModalOpen(false)}>
            Close Dialog
          </Button>
        }
      >
        <p className="text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
          This modal uses semantic dialog roles, reduced-motion aware transitions, and mobile-safe
          sheet sizing.
        </p>
      </Modal>
    </motion.div>
  );
}
