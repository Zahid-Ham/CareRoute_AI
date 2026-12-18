import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { DispatcherLayout } from '../../layouts/DispatcherLayout.jsx';
import { Button } from '../../components/ui/Button.jsx';

export function AppSectionPlaceholder({ title, description }) {
  return (
    <DispatcherLayout title={title} subtitle="Upcoming Phase 02 operational slice">
      <div className="mx-auto max-w-xl rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]">
        <div className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] px-2.5 py-1 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
          <Info size={14} aria-hidden="true" />
          <span>Upcoming Dispatcher Frame</span>
        </div>
        <h2 className="mt-3 text-[length:var(--text-section-title)] font-semibold text-[var(--color-text)]">
          {title}
        </h2>
        <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
        <div className="mt-5">
          <Link to="/app/command-center">
            <Button variant="primary" size="md">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Return to Command Center</span>
            </Button>
          </Link>
        </div>
      </div>
    </DispatcherLayout>
  );
}
