import React, { useState } from 'react';
import type { Member, Squad } from '../../types/clan';
import { createId, squadStatusLabels } from '../../utils/format';
import { FormField } from '../common/FormField';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { EntitySheet } from './EntitySheet';
import { ImageUploadField } from './ImageUploadField';

interface SquadFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  squad: Squad | null;
  squads: Squad[];
  members: Member[];
  onSave: (squad: Squad) => Promise<void>;
}

export function SquadFormSheet({ open, onOpenChange, squad, squads, members, onSave }: SquadFormSheetProps) {
  const [draft, setDraft] = useState<Squad>(
    () => squad ?? { id: createId('sq'), name: '', description: '', leaderId: null, status: 'active' }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof Squad,>(key: K, value: Squad[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = async () => {
    const next: Record<string, string> = {};
    const name = draft.name.trim();
    if (!name) next.name = 'Squad name is required.';else
    if (squads.some((s) => s.id !== draft.id && s.name.toLowerCase() === name.toLowerCase())) next.name = 'A squad with this name exists.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      await onSave({ ...draft, name, description: draft.description.trim() });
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
      title={squad ? `Edit ${squad.name}` : 'Create squad'}
      saving={saving}
      submitLabel={squad ? 'Save changes' : 'Create squad'}
      onSubmit={submit}>
      
      <ImageUploadField label="Emblem" value={draft.imageUrl} onChange={(v) => set('imageUrl', v)} maxSize={400} />
      <FormField id="sq-name" label="Squad name" error={errors.name}>
        <Input id="sq-name" value={draft.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name || undefined} />
      </FormField>
      <FormField id="sq-desc" label="Description" optional>
        <Textarea id="sq-desc" rows={3} value={draft.description} onChange={(e) => set('description', e.target.value)} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="sq-leader" label="Squad leader" hint="The leader is moved into this squad on save.">
          <Select value={draft.leaderId ?? 'none'} onValueChange={(v) => set('leaderId', v === 'none' ? null : v)}>
            <SelectTrigger id="sq-leader" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No leader</SelectItem>
              {[...members].
              sort((a, b) => a.ign.localeCompare(b.ign, undefined, { numeric: true })).
              map((m) =>
              <SelectItem key={m.id} value={m.id}>
                    {m.ign}
                  </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="sq-status" label="Status">
          <Select value={draft.status} onValueChange={(v) => set('status', v as Squad['status'])}>
            <SelectTrigger id="sq-status" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(squadStatusLabels) as Squad['status'][]).map((s) =>
              <SelectItem key={s} value={s}>
                  {squadStatusLabels[s]}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
      </div>
    </EntitySheet>);

}