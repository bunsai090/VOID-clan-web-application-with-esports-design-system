import React, { useState } from 'react';
import { Pencil, Plus, Search, UserX } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { useMemberActions } from '../../hooks/useMemberActions';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { MemberFormSheet } from '../../components/admin/MemberFormSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { MemberAvatar } from '../../components/common/MemberAvatar';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select';
import { Skeleton } from '../../components/ui/Skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import type { Member, PlayerStatus } from '../../types/clan';
import { formatDate, positionLabels } from '../../utils/format';

export function AdminMembers() {
  useDocumentTitle('Manage members');
  const { data, loading, error, reload, remove, save } = useClanData();
  const { saveMember } = useMemberActions();
  const sheet = useEditorSheet<Member>();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | PlayerStatus>('all');

  const rows = data.members.
  filter((m) => m.ign.toLowerCase().includes(query.trim().toLowerCase())).
  filter((m) => status === 'all' || m.playerStatus === status).
  sort((a, b) => a.ign.localeCompare(b.ign, undefined, { numeric: true }));

  const toggleStatus = (m: Member) =>
  runWithToast(
    () => save('members', { ...m, playerStatus: m.playerStatus === 'active' ? 'inactive' : 'active' }),
    `${m.ign} marked ${m.playerStatus === 'active' ? 'inactive' : 'active'}`
  ).catch(() => undefined);

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Members"
        description={`${data.members.length} players on the roster.`}
        actions={
        <Button onClick={sheet.openNew}>
            <Plus className="size-4" /> Add member
          </Button>
        } />
      
      {error && <div className="mb-6"><ErrorState message={error} onRetry={reload} /></div>}

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search IGN…" aria-label="Search members" className="pl-9" />
        </div>
        <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
          <SelectTrigger className="w-full sm:w-40" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {loading ?
        <div className="space-y-2 p-4">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12" />)}
          </div> :
        rows.length === 0 ?
        <div className="p-4">
            <EmptyState icon={UserX} title="No members found" description="Adjust your search or add a new member." />
          </div> :

        <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead className="hidden md:table-cell">Position</TableHead>
                <TableHead className="hidden md:table-cell">Squad</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Joined</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((m) =>
            <TableRow key={m.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <MemberAvatar ign={m.ign} src={m.profileImage} className="size-9 rounded-md" textClassName="text-[10px]" />
                      <span className="font-medium">{m.ign}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{positionLabels[m.clanPosition]}</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {data.squads.find((s) => s.id === m.squadId)?.name ?? 'Unassigned'}
                  </TableCell>
                  <TableCell>
                    <button
                  onClick={() => toggleStatus(m)}
                  className={
                  m.playerStatus === 'active' ?
                  'rounded-md bg-success/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-success' :
                  'rounded-md bg-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground'
                  }
                  aria-label={`Toggle status for ${m.ign}`}>
                  
                      {m.playerStatus}
                    </button>
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground lg:table-cell">{formatDate(m.joinDate)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(m)} aria-label={`Edit ${m.ign}`}>
                        <Pencil className="size-4" />
                      </Button>
                      <ConfirmDeleteButton
                    itemName={m.ign}
                    description="The player is removed from the roster, their squad and any linked achievements."
                    onConfirm={() => remove('members', m.id)} />
                  
                    </div>
                  </TableCell>
                </TableRow>
            )}
            </TableBody>
          </Table>
        }
      </div>

      <MemberFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        member={sheet.editing}
        members={data.members}
        squads={data.squads}
        onSave={(m) => runWithToast(() => saveMember(m), sheet.editing ? 'Member updated' : 'Member added')} />
      
    </div>);

}