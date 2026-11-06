import React, { useId, useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { fileToResizedDataUrl } from '../../utils/image';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { Label } from '../ui/Label';

interface ImageUploadFieldProps {
  label: string;
  value?: string;
  onChange: (value: string | undefined) => void;
  shape?: 'square' | 'wide';
  maxSize?: number;
  error?: string;
}

export function ImageUploadField({ label, value, onChange, shape = 'square', maxSize, error }: ImageUploadFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setLocalError('');
    try {
      onChange(await fileToResizedDataUrl(file, maxSize));
    } catch (e) {
      setLocalError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const message = localError || error;

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-4">
        <div
          className={cn(
            'relative grid shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-border bg-secondary/50',
            shape === 'square' ? 'size-20' : 'h-20 w-32'
          )}>
          
          {busy ?
          <Loader2 className="size-5 animate-spin text-muted-foreground" /> :
          value ?
          <img src={value} alt="" className="h-full w-full object-cover" /> :

          <ImagePlus className="size-5 text-muted-foreground" aria-hidden="true" />
          }
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()} disabled={busy}>
            {value ? 'Replace' : 'Upload image'}
          </Button>
          {value &&
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(undefined)}>
              <X className="size-3.5" /> Remove
            </Button>
          }
          <p className="w-full text-xs text-muted-foreground">JPG, PNG or WebP · up to 5 MB</p>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])} />
        
      </div>
      {message &&
      <p className="text-xs text-destructive" role="alert">
          {message}
        </p>
      }
    </div>);

}