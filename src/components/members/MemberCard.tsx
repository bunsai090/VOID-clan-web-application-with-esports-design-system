import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Crosshair, Shield } from 'lucide-react';
import type { Member, Squad } from '../../types/clan';
import { positionLabels } from '../../utils/format';
import { MemberAvatar } from '../common/MemberAvatar';
import { StatusDot } from '../common/StatusDot';

interface MemberCardProps {
  member: Member;
  squad?: Squad;
  clanTag: string;
}

export function MemberCard({ member, squad, clanTag }: MemberCardProps) {
  const isLeadership = member.clanPosition !== 'member';

  return (
    <Link
      to={`/members/${member.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`View ${member.ign}'s profile`}
    >
      <div className="relative overflow-hidden bg-muted/40">
        <MemberAvatar
          ign={member.ign}
          src={member.profileImage}
          className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
          textClassName="text-3xl"
        />

        {/* Clan Tag Pill */}
        <span className="absolute left-2.5 top-2.5 rounded-md border border-primary/30 bg-background/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary backdrop-blur-sm">
          [{clanTag}]
        </span>

        {/* Tactical Arrow Overlay */}
        <div className="absolute right-2.5 top-2.5 grid size-6 place-items-center rounded-md bg-background/70 text-foreground opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:text-primary">
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </div>

        {/* Position Highlight Ribbon */}
        {isLeadership && (
          <div className="absolute bottom-2 left-2.5 flex items-center gap-1 rounded bg-primary/90 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm backdrop-blur-sm">
            <Shield className="size-2.5" />
            {positionLabels[member.clanPosition]}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div>
          <h3 className="truncate font-heading text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {member.ign}
          </h3>
          <p className="font-mono text-xs text-muted-foreground">
            {isLeadership ? positionLabels[member.clanPosition] : (member.playstyle || 'Competitive Player')}
          </p>
        </div>

        {member.favoriteWeapon && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80">
            <Crosshair className="size-3 text-primary/70 shrink-0" aria-hidden="true" />
            <span className="truncate font-mono text-[11px]">{member.favoriteWeapon}</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/80 pt-3">
          <span className="truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {squad?.name ?? 'Unassigned'}
          </span>
          <StatusDot active={member.playerStatus === 'active'} />
        </div>
      </div>
    </Link>
  );
}
