import React from 'react';
import type { Member } from '../../types/clan';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { LeaderCard } from '../leadership/LeaderCard';
import { Skeleton } from '../ui/Skeleton';

interface FeaturedLeadershipProps {
  members: Member[];
  loading: boolean;
}

export function FeaturedLeadership({ members, loading }: FeaturedLeadershipProps) {
  const leader = members.find((m) => m.clanPosition === 'leader');
  const others = members.filter((m) => m.clanPosition === 'co_leader' || m.clanPosition === 'officer').slice(0, 4);

  return (
    <section className="container py-24" aria-label="Featured leadership">
      <SectionHeading eyebrow="Command" title="Featured Leadership" action={{ label: 'Full leadership', to: '/leadership' }} />
      {loading ?
      <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80 rounded-xl" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) =>
          <Skeleton key={i} className="h-[152px] rounded-xl" />
          )}
          </div>
        </div> :

      <div className="grid gap-4 lg:grid-cols-2">
          {leader &&
        <Reveal>
              <LeaderCard member={leader} featured />
            </Reveal>
        }
          <div className="grid grid-cols-2 gap-4">
            {others.map((m, i) =>
          <Reveal key={m.id} delay={i * 0.05}>
                <LeaderCard member={m} />
              </Reveal>
          )}
          </div>
        </div>
      }
    </section>);

}