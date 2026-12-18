import { motion } from 'motion/react';
import { buttonTapProps } from '../../utils/motion.js';
import { Spinner } from './Spinner.jsx';

const VARIANT_CLASSES = {
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-secondary)]',
  ghost:
    'bg-transparent text-[var(--color-text-secondary)] border border-transparent hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text)]',
  primary:
    'bg-[var(--color-primary)] text-[var(--color-on-primary)] border border-transparent hover:bg-[var(--color-primary-hover)]',
};

export function IconButton({
  icon,
  label,
  variant = 'secondary',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary;

  return (
    <motion.button
      type={type}
      aria-label={label}
      title={label}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...(isDisabled ? {} : buttonTapProps)}
      className={`cr-touch-target inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClass} ${className}`}
      {...props}
    >
      {loading ? <Spinner size={18} label={label} /> : icon}
    </motion.button>
  );
}
