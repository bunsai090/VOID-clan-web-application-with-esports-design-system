import React, { useState } from 'react';
import { ImageOff, Maximize2 } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Lightbox } from '../components/gallery/Lightbox';
import { cn } from '../utils/cn';
import { Skeleton } from '../components/ui/Skeleton';
import type { GalleryCategory } from '../types/clan';
import { galleryCategoryLabels } from '../utils/format';

const categories = Object.keys(galleryCategoryLabels) as GalleryCategory[];
const skeletonHeights = ['h-64', 'h-80', 'h-56', 'h-72', 'h-60', 'h-80'];

export function Gallery() {
  useDocumentTitle('Gallery');
  const { data, loading, error, reload } = useClanData();
  const [category, setCategory] = useState<GalleryCategory | 'all'>('all');
  const [active, setActive] = useState<number | null>(null);

  const images = [...data.gallery].
  sort((a, b) => b.uploadDate.localeCompare(a.uploadDate)).
  filter((g) => category === 'all' || g.category === category);

  return (
    <>
      <PageHeader eyebrow="Media" title="Gallery" description="Gameplay screenshots, squad photos, tournament moments and the plays worth remembering." />
      <section className="container py-12" aria-label="Gallery">
        <div role="tablist" aria-label="Image categories" className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {(['all', ...categories] as const).map((c) =>
          <button
            key={c}
            role="tab"
            aria-selected={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              'h-9 shrink-0 rounded-lg border px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              category === c ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
            )}>
            
              {c === 'all' ? 'All' : galleryCategoryLabels[c]}
            </button>
          )}
        </div>

        {error && <ErrorState message={error} onRetry={reload} />}

        {loading ?
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {skeletonHeights.map((h, i) =>
          <Skeleton key={i} className={cn('mb-4 w-full rounded-xl', h)} />
          )}
          </div> :
        images.length === 0 ?
        <EmptyState icon={ImageOff} title="No images here yet" description="Images uploaded to this category will appear here." /> :

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {images.map((img, i) =>
          <button
            key={img.id}
            onClick={() => setActive(i)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Preview: ${img.caption}`}>
            
                <img src={img.imageUrl} alt={img.caption} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <Maximize2 className="absolute right-3 top-3 size-4 text-white opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 p-4 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A78BFA]">{galleryCategoryLabels[img.category]}</p>
                  <p className="mt-1 text-sm font-medium">{img.caption}</p>
                </div>
              </button>
          )}
          </div>
        }
      </section>
      <Lightbox images={images} index={active} onChange={setActive} />
    </>);

}