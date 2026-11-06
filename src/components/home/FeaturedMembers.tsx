import React from 'react';
import type { Member, Squad } from '../../types/clan';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { MemberCard } from '../members/MemberCard';
import { MemberCardSkeleton } from '../members/MemberCardSkeleton';

interface FeaturedMembersProps {
  members: Member[];
  squads: Squad[];
  clanTag: string;
  loading: boolean;
}

export function FeaturedMembers({ members, squads, clanTag, loading }: FeaturedMembersProps) {
  const featured = members.filter((m) => m.featured).slice(0, 6);
  return (
    <section className="border-y border-border bg-card/30" aria-label="Featured members">
      <div className="container py-24">
        <SectionHeading
          eyebrow="Roster"
          title="Featured Members"
          description="A few of the players carrying the tag into every match."
          action={{ label: 'View all members', to: '/members' }} />
        
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {loading ?
          Array.from({ length: 6 }).map((_, i) => <MemberCardSkeleton key={i} />) :
          featured.map((m, i) =>
          <Reveal key={m.id} delay={i * 0.04}>
                  <MemberCard member={m} squad={squads.find((s) => s.id === m.squadId)} clanTag={clanTag} />
                </Reveal>
          )}
        </div>
      </div>
    </section>);

}