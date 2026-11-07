import React, { useId, useRef, useState } from 'react';
import { Crop, ImagePlus, Loader2, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { Label } from '../ui/Label';
import { ImageCropModal } from './ImageCropModal';

interface ImageUploadFieldProps {
  label: string;
  value?: string;
  onChange: (value: string | undefined) => void;
  shape?: 'square' | 'wide';
  maxSize?: number;
  error?: string;
}

export function ImageUploadField({ label, value, onChange, shape = 'square', error }: ImageUploadFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');

  // Cropper state
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setLocalError('Please choose an image file (JPG, PNG or WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLocalError('Image must be smaller than 5 MB.');
      return;
    }

    setBusy(true);
    setLocalError('');

    const reader = new FileReader();
    reader.onerror = () => {
      setLocalError('Could not read the selected image.');
      setBusy(false);
    };
    reader.onload = () => {
      const result = reader.result as string;
      setCropSrc(result);
      setIsCropping(true);
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  const handleCropped = (croppedDataUrl: string) => {
    onChange(croppedDataUrl);
    setIsCropping(false);
    setCropSrc(null);
  };

  const handleCancelCrop = () => {
    setIsCropping(false);
    setCropSrc(null);
  };

  const openAdjustExisting = () => {
    if (value) {
      setCropSrc(value);
      setIsCropping(true);
    }
  };

  const message = localError || error;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-4">
        {/* Thumbnail Preview Area */}
        <div
          className={cn(
            'relative grid shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-border bg-secondary/50 transition-all',
            shape === 'square' ? 'size-20' : 'h-20 w-32'
          )}
        >
          {busy ? (
            <Loader2 className="size-5 animate-spin text-muted-foreground" />
          ) : value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="size-5 text-muted-foreground" aria-hidden="true" />
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {value ? 'Replace' : 'Upload image'}
          </Button>

          {value && (
            <>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={openAdjustExisting}
                className="gap-1.5"
                title="Crop or adjust position"
              >
                <Crop className="size-3.5 text-primary" /> Adjust / Crop
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange(undefined)}
              >
                <X className="size-3.5" /> Remove
              </Button>
            </>
          )}

          <p className="w-full text-xs text-muted-foreground">
            JPG, PNG or WebP · Drag, zoom & crop to fit
          </p>
        </div>

        <input
          id={id}
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {message && (
        <p className="text-xs text-destructive" role="alert">
          {message}
        </p>
      )}

      {/* Interactive Crop & Adjust Modal */}
      {isCropping && cropSrc && (
        <ImageCropModal
          open={isCropping}
          imageSrc={cropSrc}
          initialAspect={shape}
          onCrop={handleCropped}
          onCancel={handleCancelCrop}
        />
      )}
    </div>
  );
}
