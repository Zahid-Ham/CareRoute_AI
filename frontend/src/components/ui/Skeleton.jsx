export function Skeleton({ className = 'h-4 w-full', rounded = 'rounded-md' }) {
  return <div aria-hidden="true" className={`cr-skeleton ${rounded} ${className}`} />;
}
