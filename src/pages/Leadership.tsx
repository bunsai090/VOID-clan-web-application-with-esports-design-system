import React from 'react';
import { ShieldOff } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { LeaderCard } from '../components/leadership/LeaderCard';
import { Skeleton } from '../components/ui/Skeleton';
import type { ClanPosition } from '../types/clan';

const tiers: {position: ClanPosition;title: string;eyebrow: string;}[] = [
{ position: 'leader', title: 'Clan Leader', eyebrow: 'Tier 01' },
{ position: 'co_leader', title: 'Co-Leaders', eyebrow: 'Tier 02' },
{ position: 'officer', title: 'Officers', eyebrow: 'Tier 03' },
{ position: 'moderator', title: 'Moderators', eyebrow: 'Tier 04' }];


export function Leadership() {
  useDocumentTitle('Leadership');
  const { data, loading, error, reload } = useClanData();

  return (
    <>
      <PageHeader
        eyebrow="Chain of command"
        title="Leadership"
        description="The players responsible for direction, discipline and the day-to-day running of the clan." />
      
      <div className="container space-y-20 py-20">
        {error && <ErrorState message={error} onRetry={reload} />}
        {tiers.map((tier) => {
          const people = data.members.filter((m) => m.clanPosition === tier.position);
          const isLeader = tier.position === 'leader';
          return (
            <section key={tier.position} aria-labelledby={`tier-${tier.position}`}>
              <div className="mb-8 flex items-baseline gap-4 border-b border-border pb-4">
                <span className="font-mono text-xs text-primary">{tier.eyebrow}</span>
                <h2 id={`tier-${tier.position}`} className="display text-2xl md:text-3xl">
                  {tier.title}
                </h2>
                <span className="ml-auto font-mono text-xs text-muted-foreground">{loading ? '—' : people.length}</span>
              </div>
              {loading ?
              <div className={isLeader ? '' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'}>
                  {Array.from({ length: isLeader ? 1 : 4 }).map((_, i) =>
                <Skeleton key={i} className={isLeader ? 'h-80 rounded-xl' : 'h-96 rounded-xl'} />
                )}
                </div> :
              people.length === 0 ?
              <EmptyState icon={ShieldOff} title={`No ${tier.title.toLowerCase()} assigned`} description="Admins can assign this role from the dashboard." /> :

              <div className={isLeader ? '' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'}>
                  {people.map((m, i) =>
                <Reveal key={m.id} delay={i * 0.04}>
                      <LeaderCard member={m} featured={isLeader} showDetails />
                    </Reveal>
                )}
                </div>
              }
            </section>);

        })}
      </div>
    </>);

}