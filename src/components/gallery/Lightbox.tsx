import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../../types/clan';
import { formatDate, galleryCategoryLabels } from '../../utils/format';

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export function Lightbox({ images, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && images[index] !== undefined;
  const image = open ? images[index] : null;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') onChange(((index ?? 0) + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, images.length, onChange]);

  return (
    <AnimatePresence>
      {image &&
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={image.caption}
        className="fixed inset-0 z-50 flex flex-col bg-black/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={() => onChange(null)}>
        
          <div className="flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
            <span className="font-mono text-xs uppercase tracking-widest text-white/60">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button ref={closeRef} onClick={() => onChange(null)} aria-label="Close preview" className="grid size-10 place-items-center rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]">
              <X className="size-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.stopPropagation()}>
            <button
            onClick={() => onChange(((index ?? 0) - 1 + images.length) % images.length)}
            aria-label="Previous image"
            className="absolute left-2 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
            
              <ChevronLeft className="size-5" />
            </button>
            <motion.img
            key={image.id}
            src={image.imageUrl}
            alt={image.caption}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="max-h-[75vh] max-w-full rounded-lg object-contain" />
          
            <button
            onClick={() => onChange(((index ?? 0) + 1) % images.length)}
            aria-label="Next image"
            className="absolute right-2 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
            
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="p-6 text-center text-white" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#A78BFA]">{galleryCategoryLabels[image.category]}</p>
            <p className="mt-2 font-medium">{image.caption}</p>
            <p className="mt-1 text-xs text-white/50">{formatDate(image.uploadDate)}</p>
          </div>
        </motion.div>
      }
    </AnimatePresence>);

}