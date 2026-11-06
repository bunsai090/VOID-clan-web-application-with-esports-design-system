import React from 'react';
import { cn } from '../../utils/cn';

interface StatusDotProps {
  active: boolean;
  label?: string;
  className?: string;
}

export function StatusDot({ active, label, className }: StatusDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider', className)}>
      <span
        aria-hidden="true"
        className={cn('size-1.5 rounded-full', active ? 'bg-success' : 'bg-muted-foreground/50')} />
      
      <span className={active ? 'text-foreground/80' : 'text-muted-foreground'}>
        {label ?? (active ? 'Active' : 'Inactive')}
      </span>
    </span>);

}