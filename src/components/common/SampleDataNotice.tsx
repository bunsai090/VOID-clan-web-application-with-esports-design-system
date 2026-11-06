import React from 'react';
import { Info } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SampleDataNotice({ className }: {className?: string;}) {
  return (
    <p className={cn('inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground', className)}>
      <Info className="size-3.5 text-primary" aria-hidden="true" />
      Sample data — placeholder content, not actual clan records
    </p>);

}