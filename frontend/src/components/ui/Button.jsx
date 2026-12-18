import { motion } from 'motion/react';
import { buttonTapProps } from '../../utils/motion.js';
import { Spinner } from './Spinner.jsx';

const VARIANT_CLASSES = {
  primary:
    'bg-[#0F766E] text-white hover:bg-[#115E59] border border-transparent shadow-[var(--shadow-sm)]',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-secondary)]',
  ghost:
    'bg-transparent text-[var(--color-text-secondary)] border border-transparent hover:bg-[var(--color-surface-secondary)] hover:text-[var(--color-text)]',
  danger: 'bg-[var(--color-critical)] text-white border border-transparent hover:opacity-90',
  inverse:
    'bg-white text-[#115E59] border border-transparent hover:bg-teal-50 shadow-[var(--shadow-sm)]',
  outlineLight: 'bg-transparent text-white border border-white/45 hover:bg-white/10',
};

const SIZE_CLASSES = {
  sm: 'min-h-9 px-3.5 py-1.5 text-[length:var(--text-small)]',
  md: 'min-h-[var(--touch-target-min)] px-4 py-2 text-[length:var(--text-small)]',
  lg: 'min-h-12 px-5 py-2.5 text-[length:var(--text-body)]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...(isDisabled ? {} : buttonTapProps)}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {loading && <Spinner size={16} label="Processing" />}
      {children}
    </motion.button>
  );
}
