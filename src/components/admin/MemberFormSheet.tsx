import React, { useState } from 'react';
import type { Member, Squad } from '../../types/clan';
import { createId, linesToList, listToLines, positionLabels, positionOrder, todayISO } from '../../utils/format';
import { FormField } from '../common/FormField';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { EntitySheet } from './EntitySheet';
import { ImageUploadField } from './ImageUploadField';

interface MemberFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: Member | null;
  members: Member[];
  squads: Squad[];
  onSave: (member: Member) => Promise<void>;
}

const blank = (): Member => ({
  id: createId('m'),
  ign: '',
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

function statsToLines(stats: Member['stats']) {
  return stats.map((s) => `${s.label}: ${s.value}`).join('\n');
}

function linesToStats(value: string): Member['stats'] {
  return linesToList(value).
  map((line) => {
    const [label, ...rest] = line.split(':');
    return { label: label.trim(), value: rest.join(':').trim() };
  }).
  filter((s) => s.label && s.value);
}

export function MemberFormSheet({ open, onOpenChange, member, members, squads, onSave }: MemberFormSheetProps) {
  const [draft, setDraft] = useState<Member>(() => member ?? blank());
  const [responsibilities, setResponsibilities] = useState(listToLines(draft.responsibilities));
  const [stats, setStats] = useState(statsToLines(draft.stats));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const isNew = !member;
  const currentLeader = members.find((m) => m.clanPosition === 'leader' && m.id !== draft.id);

  const set = <K extends keyof Member,>(key: K, value: Member[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const setSocial = (key: keyof Member['socialLinks'], value: string) =>
  setDraft((d) => ({ ...d, socialLinks: { ...d.socialLinks, [key]: value || undefined } }));

  const submit = async () => {
    const next: Record<string, string> = {};
    const ign = draft.ign.trim();
    if (!ign) next.ign = 'IGN is required.';else
    if (members.some((m) => m.id !== draft.id && m.ign.toLowerCase() === ign.toLowerCase())) next.ign = 'Another member already uses this IGN.';
    if (!draft.joinDate) next.joinDate = 'Join date is required.';
    const invalidStats = linesToList(stats).some((l) => !l.includes(':'));
    if (invalidStats) next.stats = 'Use one "Label: Value" pair per line.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);
    try {
      await onSave({
        ...draft,
        ign,
        biography: draft.biography.trim(),
        responsibilities: linesToList(responsibilities),
        stats: linesToStats(stats)
      });
      onOpenChange(false);
    } catch {

      // Error toast is shown by the caller; keep the sheet open.
    } finally {setSaving(false);
    }
  };

  return (
    <EntitySheet
      open={open}
      onOpenChange={onOpenChange}
      title={isNew ? 'Add member' : `Edit ${member.ign}`}
      description="Only information supplied here is shown publicly."
      saving={saving}
      submitLabel={isNew ? 'Add member' : 'Save changes'}
      onSubmit={submit}>
      
      <ImageUploadField label="Profile picture" value={draft.profileImage} onChange={(v) => set('profileImage', v)} maxSize={600} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="m-ign" label="IGN" error={errors.ign}>
          <Input id="m-ign" value={draft.ign} onChange={(e) => set('ign', e.target.value)} aria-invalid={!!errors.ign || undefined} />
        </FormField>
        <FormField id="m-real" label="Real name" optional>
          <Input id="m-real" value={draft.realName ?? ''} onChange={(e) => set('realName', e.target.value || undefined)} />
        </FormField>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="m-pos"
          label="Clan position"
          hint={draft.clanPosition === 'leader' && currentLeader ? `${currentLeader.ign} will become Co-Leader.` : undefined}>
          
          <Select value={draft.clanPosition} onValueChange={(v) => set('clanPosition', v as Member['clanPosition'])}>
            <SelectTrigger id="m-pos" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {positionOrder.map((p) =>
              <SelectItem key={p} value={p}>
                  {positionLabels[p]}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="m-squad" label="Squad">
          <Select value={draft.squadId ?? 'none'} onValueChange={(v) => set('squadId', v === 'none' ? null : v)}>
            <SelectTrigger id="m-squad" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Unassigned</SelectItem>
              {squads.map((s) =>
              <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="m-status" label="Status">
          <Select value={draft.playerStatus} onValueChange={(v) => set('playerStatus', v as Member['playerStatus'])}>
            <SelectTrigger id="m-status" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="m-join" label="Join date" error={errors.joinDate}>
          <Input
            id="m-join"
            type="date"
            value={draft.joinDate ? draft.joinDate.slice(0, 10) : todayISO()}
            onChange={(e) => set('joinDate', e.target.value)}
          />
        </FormField>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="m-weapon" label="Favorite weapon" optional>
          <Input id="m-weapon" value={draft.favoriteWeapon ?? ''} onChange={(e) => set('favoriteWeapon', e.target.value || undefined)} />
        </FormField>
        <FormField id="m-style" label="Main playstyle" optional>
          <Input id="m-style" value={draft.playstyle ?? ''} onChange={(e) => set('playstyle', e.target.value || undefined)} />
        </FormField>
      </div>
      <FormField id="m-bio" label="Biography" optional>
        <Textarea id="m-bio" rows={3} value={draft.biography} onChange={(e) => set('biography', e.target.value)} />
      </FormField>
      <FormField id="m-resp" label="Responsibilities" optional hint="One per line. Shown on the Leadership page.">
        <Textarea id="m-resp" rows={3} value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} />
      </FormField>
      <FormField id="m-stats" label="Gaming statistics" optional error={errors.stats} hint='One per line, e.g. "Season wins: 12". Leave empty to hide.'>
        <Textarea id="m-stats" rows={3} value={stats} onChange={(e) => setStats(e.target.value)} className="font-mono text-xs" />
      </FormField>
      <fieldset className="space-y-3">
        <legend className="mb-2 text-sm font-medium">Social links</legend>
        {(['discord', 'facebook', 'youtube', 'tiktok'] as const).map((k) =>
        <Input
          key={k}
          aria-label={`${k} link`}
          placeholder={`${k.charAt(0).toUpperCase() + k.slice(1)} URL`}
          value={draft.socialLinks[k] ?? ''}
          onChange={(e) => setSocial(k, e.target.value)} />

        )}
      </fieldset>
      <label className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm">
        <input type="checkbox" checked={draft.featured} onChange={(e) => set('featured', e.target.checked)} className="size-4 accent-primary" />
        Feature this player on the home page
      </label>
    </EntitySheet>);

}