import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Shield } from 'lucide-react';
import type { Member } from '../../types/clan';
import { formatDate, positionLabels } from '../../utils/format';
import { cn } from '../../utils/cn';
import { CornerBrackets } from '../common/CornerBrackets';
import { MemberAvatar } from '../common/MemberAvatar';

interface LeaderCardProps {
  member: Member;
  featured?: boolean;
  showDetails?: boolean;
}

export function LeaderCard({ member, featured = false, showDetails = false }: LeaderCardProps) {
  return (
    <article
      className={cn(
        'group relative flex overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.18)]',
        featured ? 'flex-col md:flex-row' : 'flex-col'
      )}
    >
      {featured && <CornerBrackets />}

      <Link
        to={`/members/${member.id}`}
        className={cn('relative block overflow-hidden bg-muted/30', featured ? 'md:w-2/5' : '')}
        aria-label={`View ${member.ign}'s profile`}
      >
        <MemberAvatar
          ign={member.ign}
          src={member.profileImage}
          className={cn('w-full transition-transform duration-500 group-hover:scale-[1.04]', featured && 'md:h-full')}
          textClassName={featured ? 'text-6xl' : 'text-4xl'}
        />
        <div className="absolute right-3 top-3 grid size-7 place-items-center rounded-md bg-background/80 text-foreground opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:text-primary">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </div>
      </Link>

      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', featured && 'md:p-8')}>
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
          <Shield className="size-3.5" aria-hidden="true" />
          <span>{positionLabels[member.clanPosition]}</span>
        </div>

        <h3 className={cn('mt-2 font-heading font-bold tracking-tight', featured ? 'text-3xl md:text-4xl' : 'text-xl')}>
          <Link to={`/members/${member.id}`} className="transition-colors hover:text-primary focus-visible:text-primary">
            {member.ign}
          </Link>
        </h3>

        {(featured || showDetails) && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.biography}</p>
        )}

        {showDetails && member.responsibilities.length > 0 && (
          <div className="mt-5 border-t border-border/80 pt-4">
            <h4 className="eyebrow mb-2.5">Key Responsibilities</h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground sm:text-sm">
              {member.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-primary/70" aria-hidden="true" /> Joined {formatDate(member.joinDate)}
          </span>
          <span className="rounded bg-secondary/80 px-2 py-0.5 text-[10px] text-foreground/80">
            Command
          </span>
        </div>
      </div>
    </article>
  );
}
