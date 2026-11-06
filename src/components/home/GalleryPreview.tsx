import React from 'react';
import { Link } from 'react-router-dom';
import type { GalleryImage } from '../../types/clan';
import { galleryCategoryLabels } from '../../utils/format';
import { cn } from '../../utils/cn';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { Skeleton } from '../ui/Skeleton';

interface GalleryPreviewProps {
  images: GalleryImage[];
  loading: boolean;
}

const layout = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', ''];

export function GalleryPreview({ images, loading }: GalleryPreviewProps) {
  const selected = images.slice(0, 5);
  return (
    <section className="border-y border-border bg-card/30" aria-label="Gaming gallery">
      <div className="container py-24">
        <SectionHeading eyebrow="Memories" title="Gaming Gallery" action={{ label: 'View gallery', to: '/gallery' }} />
        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4">
          {loading ?
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className={cn('rounded-xl', layout[i])} />) :
          selected.map((img, i) =>
          <Reveal key={img.id} delay={i * 0.04} className={cn('h-full', layout[i])}>
                  <Link
              to="/gallery"
              className="group relative block h-full overflow-hidden rounded-xl border border-border"
              aria-label={`Open gallery: ${img.caption}`}>
              
                    <img src={img.imageUrl} alt={img.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                      <p className="eyebrow text-primary">{galleryCategoryLabels[img.category]}</p>
                      <p className="mt-1 text-sm font-medium">{img.caption}</p>
                    </div>
                  </Link>
                </Reveal>
          )}
        </div>
      </div>
    </section>);

}