import React from 'react';
import { Pencil, X } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { useMemberActions } from '../../hooks/useMemberActions';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { MemberFormSheet } from '../../components/admin/MemberFormSheet';
import { MemberAvatar } from '../../components/common/MemberAvatar';
import { Button } from '../../components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import { Skeleton } from '../../components/ui/Skeleton';
import type { ClanPosition, Member } from '../../types/clan';
import { positionLabels } from '../../utils/format';

const tiers: {position: ClanPosition;note: string;}[] = [
{ position: 'leader', note: 'Only one Clan Leader. Assigning a new one moves the current leader to Co-Leader.' },
{ position: 'co_leader', note: 'Second in command.' },
{ position: 'officer', note: 'Squad leads, recruiters and organizers.' },
{ position: 'moderator', note: 'Community and Discord moderation.' }];


export function AdminLeadership() {
  useDocumentTitle('Manage leadership');
  const { data, loading } = useClanData();
  const { setPosition, saveMember } = useMemberActions();
  const sheet = useEditorSheet<Member>();

  const assign = (memberId: string, position: ClanPosition) => {
    const m = data.members.find((x) => x.id === memberId);
    if (!m) return;
    runWithToast(() => setPosition(m, position), `${m.ign} is now ${positionLabels[position]}`).catch(() => undefined);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Leadership" description="Assign leadership roles and edit leadership bios and responsibilities." />
      <div className="grid gap-4 lg:grid-cols-2">
        {tiers.map((tier) => {
          const people = data.members.filter((m) => m.clanPosition === tier.position);
          const candidates = data.members.
          filter((m) => m.clanPosition !== tier.position).
          sort((a, b) => a.ign.localeCompare(b.ign, undefined, { numeric: true }));
          return (
            <section key={tier.position} className="flex flex-col rounded-xl border border-border bg-card" aria-labelledby={`t-${tier.position}`}>
              <div className="border-b border-border p-5">
                <h2 id={`t-${tier.position}`} className="font-semibold">
                  {positionLabels[tier.position]} <span className="font-mono text-xs text-muted-foreground">({people.length})</span>
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">{tier.note}</p>
              </div>
              {loading ?
              <div className="space-y-2 p-5">
                  <Skeleton className="h-10" />
                  <Skeleton className="h-10" />
                </div> :

              <ul className="flex-1 divide-y divide-border">
                  {people.length === 0 && <li className="p-5 text-sm text-muted-foreground">Nobody assigned.</li>}
                  {people.map((m) =>
                <li key={m.id} className="flex items-center gap-3 px-5 py-3">
                      <MemberAvatar ign={m.ign} src={m.profileImage} className="size-9 rounded-md" textClassName="text-[10px]" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{m.ign}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {m.responsibilities.length ? m.responsibilities.join(' · ') : 'No responsibilities listed'}
                        </span>
                      </span>
                      <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(m)} aria-label={`Edit ${m.ign}`}>
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => assign(m.id, 'member')}
                    aria-label={`Remove ${m.ign} from ${positionLabels[tier.position]}`}
                    className="text-muted-foreground hover:text-destructive">
                    
                        <X className="size-4" />
                      </Button>
                    </li>
                )}
                </ul>
              }
              <div className="border-t border-border p-4">
                <Select value="" onValueChange={(v) => assign(v, tier.position)}>
                  <SelectTrigger className="w-full" aria-label={`Assign ${positionLabels[tier.position]}`}>
                    <SelectValue placeholder={tier.position === 'leader' ? 'Assign new Clan Leader…' : `Add ${positionLabels[tier.position]}…`} />
                  </SelectTrigger>
                  <SelectContent>
                    {candidates.map((m) =>
                    <SelectItem key={m.id} value={m.id}>
                        {m.ign} · {positionLabels[m.clanPosition]}
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </section>);

        })}
      </div>
      <MemberFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        member={sheet.editing}
        members={data.members}
        squads={data.squads}
        onSave={(m) => runWithToast(() => saveMember(m), 'Leadership profile updated')} />
      
    </div>);

}