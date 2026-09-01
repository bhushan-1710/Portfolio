/**
 * ui/Rule.tsx
 * Thin horizontal rule component.
 * The primary visual separator — 1px, no border-radius.
 */

interface RuleProps {
  accent?: boolean;
  className?: string;
}

export function Rule({ accent = false, className = '' }: RuleProps) {
  return (
    <hr
      className={`rule${accent ? ' rule--accent' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}
