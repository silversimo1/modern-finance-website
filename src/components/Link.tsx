import type { ReactNode } from 'react';
import { navigate } from '@/lib/router';
import type { Route } from '@/lib/router';
import { useCallback } from 'react';

interface LinkProps {
  to: Route;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Link({ to, children, className, ariaLabel }: LinkProps) {
  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to);
    },
    [to]
  );

  return (
    <a href={to} onClick={onClick} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
