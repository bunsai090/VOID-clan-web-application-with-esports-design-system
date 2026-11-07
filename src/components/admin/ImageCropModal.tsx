import React, { useEffect, useRef, useState } from 'react';
import { Check, Move, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CornerBrackets } from '../common/CornerBrackets';
import { Button } from '../ui/Button';

export type CropAspectRatio = '1:1' | '16:9' | '4:3';

interface ImageCropModalProps {
  open: boolean;
  imageSrc: string;
  initialAspect?: 'square' | 'wide';
  onCrop: (croppedDataUrl: string) => void;
  onCancel: () => void;
}

const ASPECT_MAP: Record<CropAspectRatio, { width: number; height: number; ratio: number }> = {
  '1:1': { width: 320, height: 320, ratio: 1 },
  '16:9': { width: 336, height: 189, ratio: 16 / 9 },
  '4:3': { width: 320, height: 240, ratio: 4 / 3 }
};

export function ImageCropModal({
  open,
  imageSrc,
  initialAspect = 'square',
  onCrop,
  onCancel
}: ImageCropModalProps) {
  const [aspect, setAspect] = useState<CropAspectRatio>(initialAspect === 'wide' ? '16:9' : '1:1');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [imageMeta, setImageMeta] = useState<{ width: number; height: number } | null>(null);

  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Load image dimensions
  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.onload = () => {
      setImageMeta({ width: img.naturalWidth, height: img.naturalHeight });
      // Reset transformations
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setRotation(0);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  if (!open || !imageSrc) return null;

  const currentBox = ASPECT_MAP[aspect];

  // Base dimensions to cover the crop box (like object-fit: cover)
  const isRotated = rotation % 180 !== 0;
  const naturalW = imageMeta ? (isRotated ? imageMeta.height : imageMeta.width) : 1;
  const naturalH = imageMeta ? (isRotated ? imageMeta.width : imageMeta.height) : 1;

  const coverScale = Math.max(currentBox.width / naturalW, currentBox.height / naturalH);
  const baseW = (imageMeta?.width || 1) * coverScale;
  const baseH = (imageMeta?.height || 1) * coverScale;

  // Pointer drag handling for pan
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    panStart.current = { ...pan };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setPan({
      x: panStart.current.x + dx,
      y: panStart.current.y + dy
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    setZoom((z) => Math.min(3, Math.max(1, Number((z + delta).toFixed(2)))));
  };

  const rotate90 = () => {
    setRotation((r) => (r + 90) % 360);
  };

  const resetTransform = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRotation(0);
  };

  // Perform canvas crop
  const executeCrop = () => {
    if (!imageMeta) return;

    // Export dimensions (high fidelity)
    const exportWidth = aspect === '1:1' ? 600 : aspect === '16:9' ? 960 : 800;
    const exportHeight = Math.round(exportWidth / currentBox.ratio);

    const canvas = document.createElement('canvas');
    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Background fill (dark esports theme)
    ctx.fillStyle = '#101116';
    ctx.fillRect(0, 0, exportWidth, exportHeight);

    const scaleToExport = exportWidth / currentBox.width;

    ctx.save();
    // Center of export canvas
    ctx.translate(exportWidth / 2, exportHeight / 2);
    // Pan offset scaled
    ctx.translate(pan.x * scaleToExport, pan.y * scaleToExport);
    // Rotation
    ctx.rotate((rotation * Math.PI) / 180);
    // Zoom
    ctx.scale(zoom, zoom);

    // Draw image centered
    const drawW = baseW * scaleToExport;
    const drawH = baseH * scaleToExport;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
      const croppedResult = canvas.toDataURL('image/jpeg', 0.88);
      onCrop(croppedResult);
    };
    img.src = imageSrc;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-2xl">
        <CornerBrackets />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground">Adjust & Crop Image</h3>
            <p className="font-mono text-xs text-muted-foreground">Drag to pan · Scroll or use slider to zoom</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Aspect Ratio Switcher */}
        <div className="my-4 flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Ratio:</span>
          <div className="flex gap-1.5 rounded-lg border border-border bg-background/50 p-1">
            {(['1:1', '16:9', '4:3'] as CropAspectRatio[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setAspect(r);
                  setPan({ x: 0, y: 0 });
                }}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-all ${
                  aspect === r
                    ? 'bg-primary text-primary-foreground shadow-[0_0_12px_rgba(167,139,250,0.4)]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {r === '1:1' ? '1:1 Square' : r === '16:9' ? '16:9 Banner' : '4:3'}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport / Crop Work Area */}
        <div className="relative my-2 flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-neutral-950 select-none">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

          {/* Active Crop Box with glowing border */}
          <div
            style={{ width: currentBox.width, height: currentBox.height }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            className="relative cursor-grab active:cursor-grabbing overflow-hidden rounded-lg border-2 border-primary/90 shadow-[0_0_25px_rgba(167,139,250,0.35),0_0_0_9999px_rgba(0,0,0,0.65)]"
          >
            {/* The Image inside crop viewport */}
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Crop target"
              draggable={false}
              style={{
                width: baseW,
                height: baseH,
                transform: `translate(-50%, -50%) translate(${pan.x}px, ${pan.y}px) rotate(${rotation}deg) scale(${zoom})`
              }}
              className="absolute left-1/2 top-1/2 max-w-none max-h-none pointer-events-none transition-transform duration-75 ease-out"
            />

            {/* Grid Rule of Thirds Guide lines */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-30">
              <div className="border-r border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-b border-white/60" />
              <div className="border-r border-white/60" />
              <div className="border-r border-white/60" />
              <div />
            </div>

            {/* Center Drag Badge */}
            <div className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground backdrop-blur">
              <Move className="size-2.5 text-primary" /> Drag
            </div>
          </div>
        </div>

        {/* Controls: Zoom slider & Rotate */}
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <ZoomOut className="size-4 text-muted-foreground shrink-0" />
            <input
              type="range"
              min="1"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-secondary accent-primary"
            />
            <ZoomIn className="size-4 text-muted-foreground shrink-0" />
            <span className="w-10 text-right font-mono text-xs text-muted-foreground">
              {Math.round(zoom * 100)}%
            </span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" onClick={rotate90} className="gap-1.5 text-xs">
                <RotateCw className="size-3.5 text-primary" /> Rotate 90°
              </Button>
              {(zoom > 1 || pan.x !== 0 || pan.y !== 0 || rotation !== 0) && (
                <Button type="button" variant="ghost" size="sm" onClick={resetTransform} className="text-xs">
                  Reset
                </Button>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="button" size="sm" onClick={executeCrop} className="gap-1.5">
                <Check className="size-4" /> Apply & Crop
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

