import React from 'react';
import { Search, X } from 'lucide-react';
import type { Squad } from '../../types/clan';
import { positionLabels, positionOrder } from '../../utils/format';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';

interface MemberFiltersProps {
  squads: Squad[];
  query: string;
  role: string;
  squad: string;
  status: string;
  sort: string;
  hasFilters: boolean;
  onQuery: (v: string) => void;
  onRole: (v: string) => void;
  onSquad: (v: string) => void;
  onStatus: (v: string) => void;
  onSort: (v: string) => void;
  onClear: () => void;
}

export function MemberFilters(props: MemberFiltersProps) {
  const { squads, query, role, squad, status, sort, hasFilters } = props;
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          value={query}
          onChange={(e) => props.onQuery(e.target.value)}
          placeholder="Search by IGN…"
          aria-label="Search members by in-game name"
          className="h-10 pl-9" />
        
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex">
        <Select value={role} onValueChange={props.onRole}>
          <SelectTrigger className="h-10 w-full lg:w-40" aria-label="Filter by role">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {positionOrder.map((p) =>
            <SelectItem key={p} value={p}>
                {positionLabels[p]}
              </SelectItem>
            )}
          </SelectContent>
        </Select>
        <Select value={squad} onValueChange={props.onSquad}>
          <SelectTrigger className="h-10 w-full lg:w-40" aria-label="Filter by squad">
            <SelectValue placeholder="Squad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All squads</SelectItem>
            {squads.map((s) =>
            <SelectItem key={s.id} value={s.id}>
                {s.name}
              </SelectItem>
            )}
            <SelectItem value="none">Unassigned</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={props.onStatus}>
          <SelectTrigger className="h-10 w-full lg:w-36" aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={props.onSort}>
          <SelectTrigger className="h-10 w-full lg:w-32" aria-label="Sort order">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="az">A → Z</SelectItem>
            <SelectItem value="za">Z → A</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {hasFilters &&
      <Button variant="ghost" size="lg" onClick={props.onClear} className="shrink-0">
          <X className="size-4" /> Clear
        </Button>
      }
    </div>);

}