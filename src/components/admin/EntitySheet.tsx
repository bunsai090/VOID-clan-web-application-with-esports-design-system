import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '../ui/Sheet';

interface EntitySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  saving: boolean;
  submitLabel?: string;
  onSubmit: () => void;
  children: React.ReactNode;
}

export function EntitySheet({ open, onOpenChange, title, description, saving, submitLabel = 'Save', onSubmit, children }: EntitySheetProps) {
  return (
    <Sheet open={open} onOpenChange={(o) => !saving && onOpenChange(o)}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-lg">
        <form
          noValidate
          className="flex h-full flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}>
          
          <SheetHeader className="border-b border-border p-6">
            <SheetTitle>{title}</SheetTitle>
            {description && <SheetDescription>{description}</SheetDescription>}
          </SheetHeader>
          <div className="flex-1 space-y-5 overflow-y-auto p-6">{children}</div>
          <SheetFooter className="flex-row justify-end gap-2 border-t border-border p-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="size-4 animate-spin" />} {submitLabel}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>);

}