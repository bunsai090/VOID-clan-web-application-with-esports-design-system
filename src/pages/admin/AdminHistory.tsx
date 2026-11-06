import React from 'react';
import { History as HistoryIcon, Pencil, Plus } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { HistoryFormSheet } from '../../components/admin/HistoryFormSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import type { HistoryEvent } from '../../types/clan';
import { formatDate, historyTypeLabels } from '../../utils/format';

export function AdminHistory() {
  useDocumentTitle('Manage history');
  const { data, loading, save, remove } = useClanData();
  const sheet = useEditorSheet<HistoryEvent>();
  const rows = [...data.history].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="mx-auto max-w-4xl">
      <AdminPageHeader
        title="Clan history"
        description="Timeline entries appear on the public History page in date order."
        actions={
        <Button onClick={sheet.openNew}>
            <Plus className="size-4" /> Add entry
          </Button>
        } />
      
      {loading ?
      <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div> :
      rows.length === 0 ?
      <EmptyState icon={HistoryIcon} title="No timeline entries" action={<Button onClick={sheet.openNew}>Add entry</Button>} /> :

      <ol className="relative space-y-3 border-l border-border pl-6">
          {rows.map((e) =>
        <li key={e.id} className="relative flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <span className="absolute -left-[29px] top-1/2 size-2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-background" aria-hidden="true" />
              {e.imageUrl && <img src={e.imageUrl} alt="" className="h-12 w-16 shrink-0 rounded-md object-cover" />}
              <span className="min-w-0 flex-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                  {historyTypeLabels[e.eventType]} · {formatDate(e.date)}
                </span>
                <span className="block truncate font-medium">{e.title}</span>
              </span>
              <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(e)} aria-label={`Edit ${e.title}`}>
                <Pencil className="size-4" />
              </Button>
              <ConfirmDeleteButton itemName="this entry" successMessage="Timeline entry deleted" onConfirm={() => remove('history', e.id)} />
            </li>
        )}
        </ol>
      }
      <HistoryFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        event={sheet.editing}
        onSave={(e) => runWithToast(() => save('history', e), sheet.editing ? 'Entry updated' : 'Entry added')} />
      
    </div>);

}