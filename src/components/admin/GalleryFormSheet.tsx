import React, { useState } from 'react';
import type { GalleryImage } from '../../types/clan';
import { createId, galleryCategoryLabels, todayISO } from '../../utils/format';
import { FormField } from '../common/FormField';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { EntitySheet } from './EntitySheet';
import { ImageUploadField } from './ImageUploadField';

interface GalleryFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  image: GalleryImage | null;
  onSave: (img: GalleryImage) => Promise<void>;
}

export function GalleryFormSheet({ open, onOpenChange, image, onSave }: GalleryFormSheetProps) {
  const [draft, setDraft] = useState<Partial<GalleryImage>>(
    () => image ?? { id: createId('g'), caption: '', category: 'gameplay', uploadDate: todayISO() }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    const next: Record<string, string> = {};
    if (!draft.imageUrl) next.imageUrl = 'Please upload an image.';
    if (!draft.caption?.trim()) next.caption = 'Caption is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      await onSave({
        id: draft.id ?? createId('g'),
        imageUrl: draft.imageUrl as string,
        caption: (draft.caption ?? '').trim(),
        category: draft.category ?? 'gameplay',
        uploadDate: draft.uploadDate ?? todayISO()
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
      title={image ? 'Edit image' : 'Upload image'}
      saving={saving}
      submitLabel={image ? 'Save changes' : 'Upload'}
      onSubmit={submit}>
      
      <ImageUploadField
        label="Image"
        shape="wide"
        value={draft.imageUrl}
        onChange={(v) => setDraft((d) => ({ ...d, imageUrl: v }))}
        maxSize={1400}
        error={errors.imageUrl} />
      
      <FormField id="g-caption" label="Caption" error={errors.caption}>
        <Input
          id="g-caption"
          value={draft.caption ?? ''}
          onChange={(e) => setDraft((d) => ({ ...d, caption: e.target.value }))}
          aria-invalid={!!errors.caption || undefined} />
        
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="g-cat" label="Category">
          <Select value={draft.category} onValueChange={(v) => setDraft((d) => ({ ...d, category: v as GalleryImage['category'] }))}>
            <SelectTrigger id="g-cat" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(galleryCategoryLabels) as GalleryImage['category'][]).map((c) =>
              <SelectItem key={c} value={c}>
                  {galleryCategoryLabels[c]}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </FormField>
        <FormField id="g-date" label="Date">
          <Input
            id="g-date"
            type="date"
            value={draft.uploadDate ? draft.uploadDate.slice(0, 10) : todayISO()}
            onChange={(e) => setDraft((d) => ({ ...d, uploadDate: e.target.value }))}
          />
        </FormField>
      </div>
    </EntitySheet>);

}