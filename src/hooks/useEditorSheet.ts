import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';

/** Open/close + "which record" state for admin create/edit sheets. */
export function useEditorSheet<T>() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [key, setKey] = useState(0);

  const openNew = useCallback(() => {
    setEditing(null);
    setKey((k) => k + 1);
    setOpen(true);
  }, []);

  const openEdit = useCallback((item: T) => {
    setEditing(item);
    setKey((k) => k + 1);
    setOpen(true);
  }, []);

  return { open, setOpen, editing, key, openNew, openEdit };
}

/** Runs a save action with success/error toasts. Rethrows so forms stay open on failure. */
export async function runWithToast(action: () => Promise<void>, success: string) {
  try {
    await action();
    toast.success(success);
  } catch (e) {
    toast.error(e instanceof Error ? e.message : 'Something went wrong');
    throw e;
  }
}