import React, { useState } from 'react';
import { Loader2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle } from
'../ui/AlertDialog';
import { Button } from '../ui/Button';

interface ConfirmDeleteButtonProps {
  itemName: string;
  description?: string;
  onConfirm: () => Promise<void>;
  successMessage?: string;
  variant?: 'icon' | 'button';
}

export function ConfirmDeleteButton({ itemName, description, onConfirm, successMessage, variant = 'icon' }: ConfirmDeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
      toast.success(successMessage ?? `${itemName} deleted`);
      setOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {variant === 'icon' ?
      <Button variant="ghost" size="icon-sm" onClick={() => setOpen(true)} aria-label={`Delete ${itemName}`} className="text-muted-foreground hover:text-destructive">
          <Trash2 className="size-4" />
        </Button> :

      <Button variant="destructive" size="sm" onClick={() => setOpen(true)}>
          <Trash2 className="size-3.5" /> Delete
        </Button>
      }
      <AlertDialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {itemName}?</AlertDialogTitle>
            <AlertDialogDescription>{description ?? 'This action cannot be undone.'}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </AlertDialogCancel>
            <Button variant="destructive" onClick={handleConfirm} disabled={busy}>
              {busy && <Loader2 className="size-4 animate-spin" />} Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>);

}