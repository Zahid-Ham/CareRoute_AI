import { AlertCircle, AlertTriangle, CheckCircle2, Info, MinusCircle } from 'lucide-react';

const TONE_MAP = {
  success: {
    container:
      'bg-[var(--color-success-soft)] text-[var(--color-success)] border-[var(--color-success)]/25',
    Icon: CheckCircle2,
  },
  warning: {
    container:
      'bg-[var(--color-warning-soft)] text-[var(--color-warning)] border-[var(--color-warning)]/25',
    Icon: AlertTriangle,
  },
  critical: {
    container:
      'bg-[var(--color-critical-soft)] text-[var(--color-critical)] border-[var(--color-critical)]/25',
    Icon: AlertCircle,
  },
  info: {
    container: 'bg-[var(--color-info-soft)] text-[var(--color-info)] border-[var(--color-info)]/25',
    Icon: Info,
  },
  neutral: {
    container:
      'bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] border-[var(--color-border)]',
    Icon: MinusCircle,
  },
};

export function StatusIndicator({ tone = 'neutral', label, className = '' }) {
  const config = TONE_MAP[tone] || TONE_MAP.neutral;
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-[length:var(--text-caption)] font-medium ${config.container} ${className}`}
    >
      <Icon size={14} aria-hidden="true" className="shrink-0" />
      <span>{label}</span>
    </span>
  );
}
