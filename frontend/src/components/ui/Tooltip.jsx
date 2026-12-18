import { useId, useState } from 'react';

export function Tooltip({ content, children }) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setVisible(false);
      }}
    >
      <span aria-describedby={visible ? tooltipId : undefined}>{children}</span>
      {visible && content && (
        <span
          id={tooltipId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-[var(--z-tooltip)] mb-2 -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[length:var(--text-caption)] font-medium text-[var(--color-text)] shadow-[var(--shadow-md)]"
        >
          {content}
        </span>
      )}
    </span>
  );
}
