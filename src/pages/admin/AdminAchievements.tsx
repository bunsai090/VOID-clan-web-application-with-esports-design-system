import React from 'react';
import { Pencil, Plus, Trophy } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { achievementIcons } from '../../components/achievements/AchievementCard';
import { AchievementFormSheet } from '../../components/admin/AchievementFormSheet';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import type { Achievement } from '../../types/clan';
import { achievementCategoryLabels, formatDate } from '../../utils/format';

export function AdminAchievements() {
  useDocumentTitle('Manage achievements');
  const { data, loading, save, remove } = useClanData();
  const sheet = useEditorSheet<Achievement>();
  const rows = [...data.achievements].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Achievements"
        description="Victories, tournaments, championships, MVPs and recognitions."
        actions={
        <Button onClick={sheet.openNew}>
            <Plus className="size-4" /> Add achievement
          </Button>
        } />
      
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {loading ?
        <div className="space-y-2 p-4">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div> :
        rows.length === 0 ?
        <div className="p-4">
            <EmptyState icon={Trophy} title="No achievements yet" action={<Button onClick={sheet.openNew}>Add achievement</Button>} />
          </div> :

        <ul className="divide-y divide-border">
            {rows.map((a) => {
            const Icon = achievementIcons[a.category];
            const member = data.members.find((m) => m.id === a.memberId);
            return (
              <li key={a.id} className="flex items-center gap-4 px-5 py-3">
                  {a.imageUrl ?
                <img src={a.imageUrl} alt="" className="h-10 w-14 shrink-0 rounded-md object-cover" /> :

                <span className="grid h-10 w-14 shrink-0 place-items-center rounded-md bg-secondary">
                      <Icon className="size-4 text-primary" aria-hidden="true" />
                    </span>
                }
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{a.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {achievementCategoryLabels[a.category]} · {formatDate(a.date)} · {member?.ign ?? 'Whole clan'}
                    </span>
                  </span>
                  <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(a)} aria-label={`Edit ${a.title}`}>
                    <Pencil className="size-4" />
                  </Button>
                  <ConfirmDeleteButton itemName="this achievement" successMessage="Achievement deleted" onConfirm={() => remove('achievements', a.id)} />
                </li>);

          })}
          </ul>
        }
      </div>
      <AchievementFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        achievement={sheet.editing}
        members={data.members}
        onSave={(a) => runWithToast(() => save('achievements', a), sheet.editing ? 'Achievement updated' : 'Achievement added')} />
      
    </div>);

}