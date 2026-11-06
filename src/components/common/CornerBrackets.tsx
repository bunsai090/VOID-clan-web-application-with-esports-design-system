import React from 'react';
import { cn } from '../../utils/cn';

/** Subtle HUD-style corner brackets for featured cards. Parent must be `relative`. */
export function CornerBrackets({ className }: {className?: string;}) {
  const base = 'pointer-events-none absolute size-3 border-primary/60';
  return (
    <span aria-hidden="true" className={className}>
      <span className={cn(base, 'left-2 top-2 border-l border-t')} />
      <span className={cn(base, 'right-2 top-2 border-r border-t')} />
      <span className={cn(base, 'bottom-2 left-2 border-b border-l')} />
      <span className={cn(base, 'bottom-2 right-2 border-b border-r')} />
    </span>);

}