import React, { useState } from 'react';
import type { Achievement, Member } from '../../types/clan';
import { achievementCategoryLabels, createId, todayISO } from '../../utils/format';
import { FormField } from '../common/FormField';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { EntitySheet } from './EntitySheet';
import { ImageUploadField } from './ImageUploadField';

interface AchievementFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  achievement: Achievement | null;
  members: Member[];
  onSave: (a: Achievement) => Promise<void>;
}

export function AchievementFormSheet({ open, onOpenChange, achievement, members, onSave }: AchievementFormSheetProps) {
  const [draft, setDraft] = useState<Achievement>(
    () => achievement ?? { id: createId('a'), title: '', description: '', date: todayISO(), memberId: null, category: 'victory' }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof Achievement,>(key: K, value: Achievement[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = async () => {
    const next: Record<string, string> = {};
    if (!draft.title.trim()) next.title = 'Title is required.';
    if (!draft.date) next.date = 'Date is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      await onSave({ ...draft, title: draft.title.trim(), description: draft.description.trim() });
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
      title={achievement ? 'Edit achievement' : 'Add achievement'}
      saving={saving}
      submitLabel={achievement ? 'Save changes' : 'Add achievement'}
      onSubmit={submit}>
      
      <ImageUploadField label="Image" shape="wide" value={draft.imageUrl} onChange={(v) => set('imageUrl', v)} />
      <FormField id="a-title" label="Title" error={errors.title}>
        <Input id="a-title" value={draft.title} onChange={(e) => set('title', e.target.value)} aria-invalid={!!errors.title || undefined} />
      </FormField>
      <FormField id="a-desc" label="Description" optional>
        <Textarea id="a-desc" rows={3} value={draft.description} onChange={(e) => set('description', e.target.value)} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="a-cat" label="Category">
          <Select value={draft.category} onValueChange={(v) => set('category', v as Achievement['category'])}>
            <SelectTrigger id="a-cat" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(achievementCategoryLabels) as Achievement['category'][]).map((c) =>
              <SelectItem key={c} value={c}>
                  {achievementCategoryLabels[c]}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="a-date" label="Date" error={errors.date}>
          <Input
            id="a-date"
            type="date"
            value={draft.date ? draft.date.slice(0, 10) : todayISO()}
            onChange={(e) => set('date', e.target.value)}
          />
        </FormField>
      </div>
      <FormField id="a-member" label="Linked player" hint="Shown as MVP / individual winner. Leave empty for clan-wide achievements.">
        <Select value={draft.memberId ?? 'none'} onValueChange={(v) => set('memberId', v === 'none' ? null : v)}>
          <SelectTrigger id="a-member" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Whole clan</SelectItem>
            {members.map((m) =>
            <SelectItem key={m.id} value={m.id}>
                {m.ign}
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </FormField>
    </EntitySheet>);

}