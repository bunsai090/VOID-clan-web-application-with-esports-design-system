import React, { useState } from 'react';
import type { HistoryEvent } from '../../types/clan';
import { createId, historyTypeLabels, todayISO } from '../../utils/format';
import { FormField } from '../common/FormField';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { EntitySheet } from './EntitySheet';
import { ImageUploadField } from './ImageUploadField';

interface HistoryFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: HistoryEvent | null;
  onSave: (e: HistoryEvent) => Promise<void>;
}

export function HistoryFormSheet({ open, onOpenChange, event, onSave }: HistoryFormSheetProps) {
  const [draft, setDraft] = useState<HistoryEvent>(
    () => event ?? { id: createId('h'), title: '', description: '', date: todayISO(), eventType: 'milestone' }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof HistoryEvent,>(key: K, value: HistoryEvent[K]) => setDraft((d) => ({ ...d, [key]: value }));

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
      title={event ? 'Edit timeline entry' : 'Add timeline entry'}
      saving={saving}
      submitLabel={event ? 'Save changes' : 'Add entry'}
      onSubmit={submit}>
      
      <ImageUploadField label="Image" shape="wide" value={draft.imageUrl} onChange={(v) => set('imageUrl', v)} />
      <FormField id="h-title" label="Title" error={errors.title}>
        <Input id="h-title" value={draft.title} onChange={(e) => set('title', e.target.value)} aria-invalid={!!errors.title || undefined} />
      </FormField>
      <FormField id="h-desc" label="Description" optional>
        <Textarea id="h-desc" rows={4} value={draft.description} onChange={(e) => set('description', e.target.value)} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="h-type" label="Event type">
          <Select value={draft.eventType} onValueChange={(v) => set('eventType', v as HistoryEvent['eventType'])}>
            <SelectTrigger id="h-type" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(historyTypeLabels) as HistoryEvent['eventType'][]).map((t) =>
              <SelectItem key={t} value={t}>
                  {historyTypeLabels[t]}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="h-date" label="Date" error={errors.date}>
          <Input
            id="h-date"
            type="date"
            value={draft.date ? draft.date.slice(0, 10) : todayISO()}
            onChange={(e) => set('date', e.target.value)}
          />
        </FormField>
      </div>
    </EntitySheet>);

}