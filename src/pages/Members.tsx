import React from 'react';
import { UserX } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMemberDirectory } from '../hooks/useMemberDirectory';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Pager } from '../components/common/Pager';
import { MemberCard } from '../components/members/MemberCard';
import { MemberCardSkeleton } from '../components/members/MemberCardSkeleton';
import { MemberFilters } from '../components/members/MemberFilters';
import { Button } from '../components/ui/Button';

export function Members() {
  useDocumentTitle('Members');
  const { data, loading, error, reload } = useClanData();
  const dir = useMemberDirectory(data.members);
  const activeCount = data.members.filter((m) => m.playerStatus === 'active').length;

  return (
    <>
      <PageHeader
        eyebrow="Directory"
        title="Members"
        description="Every player wearing the tag. Search by in-game name, or filter by role, squad and activity.">
        
        <div className="flex gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>
            <span className="text-2xl font-semibold text-foreground">{loading ? '—' : data.members.length}</span> Total
          </span>
          <span>
            <span className="text-2xl font-semibold text-success">{loading ? '—' : activeCount}</span> Active
          </span>
        </div>
      </PageHeader>

      <section className="container space-y-8 py-12" aria-label="Member directory">
        <MemberFilters
          squads={data.squads}
          query={dir.query}
          role={dir.role}
          squad={dir.squad}
          status={dir.status}
          sort={dir.sort}
          hasFilters={dir.hasFilters}
          onQuery={dir.setQuery}
          onRole={dir.setRole}
          onSquad={dir.setSquad}
          onStatus={dir.setStatus}
          onSort={dir.setSort}
          onClear={dir.clearFilters} />
        

        {error && <ErrorState message={error} onRetry={reload} />}

        {!loading &&
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground" aria-live="polite">
            Showing {dir.pageItems.length} of {dir.filtered.length} players
          </p>
        }

        {loading ?
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) =>
          <MemberCardSkeleton key={i} />
          )}
          </div> :
        dir.filtered.length === 0 ?
        <EmptyState
          icon={UserX}
          title="No players found"
          description="No members match your search and filters."
          action={
          <Button variant="outline" onClick={dir.clearFilters}>
                Clear filters
              </Button>
          } /> :


        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {dir.pageItems.map((m) =>
          <MemberCard
            key={m.id}
            member={m}
            squad={data.squads.find((s) => s.id === m.squadId)}
            clanTag={data.settings.clanTag} />

          )}
          </div>
        }

        <Pager page={dir.currentPage} pageCount={dir.pageCount} onPage={dir.setPage} />
      </section>
    </>);

}