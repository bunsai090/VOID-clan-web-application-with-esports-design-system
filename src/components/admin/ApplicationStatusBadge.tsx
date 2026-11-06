import React from 'react';
import type { ApplicationStatus } from '../../types/clan';
import { applicationStatusLabels } from '../../utils/format';
import { cn } from '../../utils/cn';

const styles: Record<ApplicationStatus, string> = {
  pending: 'bg-primary/15 text-primary',
  reviewing: 'bg-secondary text-foreground',
  approved: 'bg-success/15 text-success',
  rejected: 'bg-destructive/15 text-destructive'
};

export function ApplicationStatusBadge({ status }: {status: ApplicationStatus;}) {
  return (
    <span className={cn('inline-flex rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest', styles[status])}>
      {applicationStatusLabels[status]}
    </span>);

}