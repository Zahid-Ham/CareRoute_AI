import { StatusIndicator } from '../ui/StatusIndicator.jsx';

const STATE_CONFIG = {
  checking: { tone: 'info', label: 'Backend: Checking...' },
  connected: { tone: 'success', label: 'Backend: Connected' },
  degraded: { tone: 'warning', label: 'Backend: Degraded' },
  disconnected: { tone: 'critical', label: 'Backend: Disconnected' },
};

export function ConnectionStatus({ state = 'checking', detail }) {
  const config = STATE_CONFIG[state] || STATE_CONFIG.checking;

  return (
    <div className="inline-flex flex-wrap items-center gap-2" aria-live="polite">
      <StatusIndicator tone={config.tone} label={config.label} />
      {detail && (
        <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
          {detail}
        </span>
      )}
    </div>
  );
}
