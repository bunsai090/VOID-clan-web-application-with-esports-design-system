import React from 'react';
import { ImageOff, Pencil, Upload } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { runWithToast, useEditorSheet } from '../../hooks/useEditorSheet';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ConfirmDeleteButton } from '../../components/admin/ConfirmDeleteButton';
import { GalleryFormSheet } from '../../components/admin/GalleryFormSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import type { GalleryImage } from '../../types/clan';
import { formatDate, galleryCategoryLabels } from '../../utils/format';

export function AdminGallery() {
  useDocumentTitle('Manage gallery');
  const { data, loading, save, remove } = useClanData();
  const sheet = useEditorSheet<GalleryImage>();
  const images = [...data.gallery].sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title="Gallery"
        description={`${images.length} images`}
        actions={
        <Button onClick={sheet.openNew}>
            <Upload className="size-4" /> Upload image
          </Button>
        } />
      
      {loading ?
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[4/3] rounded-xl" />)}
        </div> :
      images.length === 0 ?
      <EmptyState icon={ImageOff} title="No images yet" action={<Button onClick={sheet.openNew}>Upload image</Button>} /> :

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((img) =>
        <li key={img.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <img src={img.imageUrl} alt={img.caption} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="flex items-start gap-1 p-3">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{img.caption}</span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {galleryCategoryLabels[img.category]} · {formatDate(img.uploadDate)}
                  </span>
                </span>
                <Button variant="ghost" size="icon-sm" onClick={() => sheet.openEdit(img)} aria-label={`Edit ${img.caption}`}>
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton itemName="this image" successMessage="Image deleted" onConfirm={() => remove('gallery', img.id)} />
              </div>
            </li>
        )}
        </ul>
      }
      <GalleryFormSheet
        key={sheet.key}
        open={sheet.open}
        onOpenChange={sheet.setOpen}
        image={sheet.editing}
        onSave={(img) => runWithToast(() => save('gallery', img), sheet.editing ? 'Image updated' : 'Image uploaded')} />
      
    </div>);

}