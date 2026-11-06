import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — VOID` : 'VOID — Official Rules of Survival Clan';
  }, [title]);
}