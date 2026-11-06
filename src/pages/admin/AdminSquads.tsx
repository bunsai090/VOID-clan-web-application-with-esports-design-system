import React from 'react';
import { Crown, Pencil, Plus, UsersRound, X } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { useMemberActions } from '../../hooks/useMemberActions';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { SquadFormSheet } from '../../components/admin/SquadFormSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { MemberAvatar } from '../../components/common/MemberAvatar';
import { SquadEmblem } from '../../components/squads/SquadEmblem';
import { Button } from '../../components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import { Skeleton } from '../../components/ui/Skeleton';
import type { Squad } from '../../types/clan';
import { squadStatusLabels } from '../../utils/format';

export function AdminSquads() {
  useDocumentTitle('Manage squads');
  const { data, loading, remove } = useClanData();
  const { assignSquad, saveSquad } = useMemberActions();
  const sheet = useEditorSheet<Squad>();

  const move = (memberId: string, squadId: string | null) => {
    const m = data.members.find((x) => x.id === memberId);
    if (!m) return;
    const target = data.squads.find((s) => s.id === squadId);
    runWithToast(() => assignSquad(m, squadId), target ? `${m.ign} moved to ${target.name}` : `${m.ign} unassigned`).catch(() => undefined);
  };

  const unassigned = data.members.filter((m) => !m.squadId);

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Squads"
        description={`${data.squads.length} squads · ${unassigned.length} unassigned players`}
        actions={
        <Button onClick={sheet.openNew}>
            <Plus className="size-4" /> Create squad
          </Button>
        } />
      

      {loading ?
      <div className="grid gap-4 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-xl" />)}
        </div> :
      data.squads.length === 0 ?
      <EmptyState icon={UsersRound} title="No squads yet" description="Create your first squad to organize members." action={<Button onClick={sheet.openNew}>Create squad</Button>} /> :

      <div className="grid gap-4 lg:grid-cols-2">
          {data.squads.map((squad) => {
          const roster = data.members.filter((m) => m.squadId === squad.id);
          const others = data.members.
          filter((m) => m.squadId !== squad.id).
          sort((a, b) => a.ign.localeCompare(b.ign, undefined, { numeric: true }));
          return (
            <section key={squad.id} className="flex flex-col rounded-xl border border-border bg-card" aria-labelledby={`sq-${squad.id}`}>
                <div className="flex items-start gap-4 border-b border-border p-5">
                  <SquadEmblem squad={squad} className="size-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h2 id={`sq-${squad.id}`} className="font-semibold">{squad.name}</h2>
                    <p className="text-xs text-muted-foreground">
                      {squadStatusLabels[squad.status]} · {roster.length} members · Leader:{' '}
                      {data.members.find((m) => m.id === squad.leaderId)?.ign ?? 'none'}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(squad)} aria-label={`Edit ${squad.name}`}>
                    <Pencil className="size-4" />
                  </Button>
                  <ConfirmDeleteButton
                  itemName={squad.name}
                  description="Members in this squad will become unassigned."
                  onConfirm={() => remove('squads', squad.id)} />
                
                </div>
                <ul className="flex-1 divide-y divide-border">
                  {roster.length === 0 && <li className="p-5 text-sm text-muted-foreground">No members in this squad.</li>}
                  {roster.map((m) =>
                <li key={m.id} className="flex items-center gap-3 px-5 py-2.5">
                      <MemberAvatar ign={m.ign} src={m.profileImage} className="size-8 rounded-md" textClassName="text-[9px]" />
                      <span className="flex min-w-0 flex-1 items-center gap-1.5 text-sm font-medium">
                        <span className="truncate">{m.ign}</span>
                        {m.id === squad.leaderId && <Crown className="size-3.5 shrink-0 text-primary" aria-label="Squad leader" />}
                      </span>
                      <Select value={squad.id} onValueChange={(v) => move(m.id, v === 'none' ? null : v)}>
                        <SelectTrigger size="sm" className="w-36" aria-label={`Transfer ${m.ign}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {data.squads.map((s) =>
                      <SelectItem key={s.id} value={s.id}>
                              {s.name}
                            </SelectItem>
                      )}
                          <SelectItem value="none">Unassigned</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => move(m.id, null)}
                    aria-label={`Remove ${m.ign} from ${squad.name}`}
                    className="text-muted-foreground hover:text-destructive">
                    
                        <X className="size-4" />
                      </Button>
                    </li>
                )}
                </ul>
                <div className="border-t border-border p-4">
                  <Select value="" onValueChange={(v) => move(v, squad.id)}>
                    <SelectTrigger className="w-full" aria-label={`Add member to ${squad.name}`}>
                      <SelectValue placeholder="Add member…" />
                    </SelectTrigger>
                    <SelectContent>
                      {others.map((m) =>
                    <SelectItem key={m.id} value={m.id}>
                          {m.ign} · {data.squads.find((s) => s.id === m.squadId)?.name ?? 'Unassigned'}
                        </SelectItem>
                    )}
                    </SelectContent>
                  </Select>
                </div>
              </section>);

        })}
        </div>
      }

      <SquadFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        squad={sheet.editing}
        squads={data.squads}
        members={data.members}
        onSave={(s) => runWithToast(() => saveSquad(s), sheet.editing ? 'Squad updated' : 'Squad created')} />
      
    </div>);

}