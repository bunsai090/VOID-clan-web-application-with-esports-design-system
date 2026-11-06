import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Member } from '../types/clan';

export const PAGE_SIZE = 12;
export type SortOrder = 'az' | 'za';

export function useMemberDirectory(members: Member[]) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const role = params.get('role') ?? 'all';
  const squad = params.get('squad') ?? 'all';
  const status = params.get('status') ?? 'all';
  const sort = params.get('sort') as SortOrder ?? 'az';
  const page = Math.max(1, Number(params.get('page')) || 1);

  const update = (key: string, value: string, defaultValue: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === defaultValue || value === '') next.delete(key);else
        next.set(key, value);
        if (key !== 'page') next.delete('page');
        return next;
      },
      { replace: true }
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.
    filter((m) => q ? m.ign.toLowerCase().includes(q) : true).
    filter((m) => role === 'all' ? true : m.clanPosition === role).
    filter((m) => squad === 'all' ? true : squad === 'none' ? m.squadId === null : m.squadId === squad).
    filter((m) => status === 'all' ? true : m.playerStatus === status).
    sort((a, b) => {
      const cmp = a.ign.localeCompare(b.ign, undefined, { numeric: true, sensitivity: 'base' });
      return sort === 'za' ? -cmp : cmp;
    });
  }, [members, query, role, squad, status, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasFilters = query !== '' || role !== 'all' || squad !== 'all' || status !== 'all';

  return {
    query,
    role,
    squad,
    status,
    sort,
    currentPage,
    pageCount,
    filtered,
    pageItems,
    hasFilters,
    setQuery: (v: string) => update('q', v, ''),
    setRole: (v: string) => update('role', v, 'all'),
    setSquad: (v: string) => update('squad', v, 'all'),
    setStatus: (v: string) => update('status', v, 'all'),
    setSort: (v: string) => update('sort', v, 'az'),
    setPage: (p: number) => update('page', String(p), '1'),
    clearFilters: () => setParams(new URLSearchParams(), { replace: true })
  };
}