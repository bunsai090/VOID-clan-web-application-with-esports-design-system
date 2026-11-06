import React, { useState } from 'react';
import { ChevronRight, Inbox } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast } from '../../hooks/useEditorSheet';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ApplicationDialog } from '../../components/admin/ApplicationDialog';
import { ApplicationStatusBadge } from '../../components/admin/ApplicationStatusBadge';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { EmptyState } from '../../components/common/EmptyState';
import { cn } from '../../utils/cn';
import { Skeleton } from '../../components/ui/Skeleton';
import type { Application, ApplicationStatus } from '../../types/clan';
import { applicationStatusLabels, createId, formatDate, todayISO } from '../../utils/format';

const filters: (ApplicationStatus | 'all')[] = ['all', 'pending', 'reviewing', 'approved', 'rejected'];

export function AdminApplications() {
  useDocumentTitle('Applications');
  const { data, loading, save, remove } = useClanData();
  const [filter, setFilter] = useState<ApplicationStatus | 'all'>('pending');
  const [selected, setSelected] = useState<Application | null>(null);

  const rows = [...data.applications].
  filter((a) => filter === 'all' || a.status === filter).
  sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));

  const update = (app: Application, status: ApplicationStatus, createMember: boolean) =>
  runWithToast(async () => {
    await save('applications', { ...app, status });
    const exists = data.members.some((m) => m.ign.toLowerCase() === app.ign.toLowerCase());
    if (status === 'approved' && createMember && !exists) {
      await save('members', {
        id: createId('m'),
        ign: app.ign,
        biography: '',
        clanPosition: 'member',
        squadId: null,
        joinDate: todayISO(),
        playerStatus: 'active',
        responsibilities: [],
        socialLinks: {},
        stats: [],
        featured: false
      });
    }
  }, status === 'approved' ? `${app.ign} approved${createMember ? ' and added to roster' : ''}` : `Application marked ${applicationStatusLabels[status].toLowerCase()}`);

  return (
    <div className="mx-auto max-w-5xl">
      <AdminPageHeader title="Applications" description="Review recruitment applications submitted from the public site." />
      <div role="tablist" aria-label="Filter applications" className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => {
          const count = f === 'all' ? data.applications.length : data.applications.filter((a) => a.status === f).length;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm transition-colors',
                filter === f ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
              )}>
              
              {f === 'all' ? 'All' : applicationStatusLabels[f]}
              <span className="font-mono text-xs opacity-70">{count}</span>
            </button>);

        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {loading ?
        <div className="space-y-2 p-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div> :
        rows.length === 0 ?
        <div className="p-4">
            <EmptyState icon={Inbox} title="No applications here" description="Applications matching this status will appear here." />
          </div> :

        <ul className="divide-y divide-border">
            {rows.map((a) =>
          <li key={a.id} className="flex items-center gap-2 pr-3">
                <button onClick={() => setSelected(a)} className="flex min-w-0 flex-1 items-center gap-4 px-5 py-3 text-left transition-colors hover:bg-secondary/40">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{a.ign}</span>
                    <span className="block truncate text-xs text-muted-foreground">{a.reason}</span>
                  </span>
                  <span className="hidden font-mono text-xs text-muted-foreground sm:block">{formatDate(a.submittedAt)}</span>
                  <ApplicationStatusBadge status={a.status} />
                  <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </button>
                <ConfirmDeleteButton itemName={`${a.ign}'s application`} successMessage="Application deleted" onConfirm={() => remove('applications', a.id)} />
              </li>
          )}
          </ul>
        }
      </div>
      <ApplicationDialog application={selected} onOpenChange={(o) => !o && setSelected(null)} onUpdate={update} />
    </div>);

}