import React from 'react';
import { Users } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { SquadCard } from '../components/squads/SquadCard';
import { Skeleton } from '../components/ui/Skeleton';

export function Squads() {
  useDocumentTitle('Squads');
  const { data, loading, error, reload } = useClanData();
  const unassigned = data.members.filter((m) => !m.squadId).length;

  return (
    <>
      <PageHeader
        eyebrow="Formations"
        title="Squads"
        description="VOID fights as organized squads. Each unit has its own leader, identity and roster." />
      
      <section className="container space-y-6 py-16" aria-label="Squad list">
        {error && <ErrorState message={error} onRetry={reload} />}
        {loading ?
        <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) =>
          <Skeleton key={i} className="h-52 rounded-xl" />
          )}
          </div> :
        data.squads.length === 0 ?
        <EmptyState icon={Users} title="No squads yet" description="Squads created by admins will appear here." /> :

        <>
            <div className="grid gap-4 md:grid-cols-2">
              {data.squads.map((s, i) =>
            <Reveal key={s.id} delay={i * 0.04}>
                  <SquadCard squad={s} members={data.members.filter((m) => m.squadId === s.id)} />
                </Reveal>
            )}
            </div>
            {unassigned > 0 &&
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {unassigned} {unassigned === 1 ? 'player is' : 'players are'} not yet assigned to a squad.
              </p>
          }
          </>
        }
      </section>
    </>);

}