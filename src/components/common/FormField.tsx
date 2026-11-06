import React from 'react';
import { Label } from '../ui/Label';

interface FormFieldProps {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ id, label, optional, hint, error, children, className }: FormFieldProps) {
  return (
    <div className={className ?? 'space-y-2'}>
      <Label htmlFor={id} className="flex items-center gap-2">
        {label}
        {optional && <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Optional</span>}
      </Label>
      {children}
      {error ?
      <p id={`${id}-error`} className="text-xs text-destructive" role="alert">
          {error}
        </p> :
      hint ?
      <p className="text-xs text-muted-foreground">{hint}</p> :
      null}
    </div>);

}