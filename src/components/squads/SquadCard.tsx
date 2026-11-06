import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Crown } from 'lucide-react';
import type { Member, Squad } from '../../types/clan';
import { positionLabels, squadStatusLabels } from '../../utils/format';
import { cn } from '../../utils/cn';
import { MemberAvatar } from '../common/MemberAvatar';
import { StatusDot } from '../common/StatusDot';
import { SquadEmblem } from './SquadEmblem';

interface SquadCardProps {
  squad: Squad;
  members: Member[];
}

export function SquadCard({ squad, members }: SquadCardProps) {
  const [open, setOpen] = useState(false);
  const leader = members.find((m) => m.id === squad.leaderId);
  const roster = [...members].sort((a, b) =>
    a.id === squad.leaderId ? -1 : b.id === squad.leaderId ? 1 : a.ign.localeCompare(b.ign)
  );
  const rosterId = `roster-${squad.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.16)]">
      <div className="flex gap-5 p-6">
        <SquadEmblem squad={squad} className="size-16 shrink-0 transition-transform duration-300 group-hover:scale-105" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-heading text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {squad.name}
            </h2>
            <span
              className={cn(
                'rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest',
                squad.status === 'recruiting' && 'border-primary/40 bg-primary/10 text-primary shadow-sm',
                squad.status === 'active' && 'border-success/40 bg-success/10 text-success shadow-sm',
                squad.status === 'inactive' && 'border-border bg-secondary text-muted-foreground'
              )}
            >
              {squadStatusLabels[squad.status]}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{squad.description}</p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-4 border-t border-border px-6 py-4 bg-muted/20">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {roster.slice(0, 5).map((m) => (
              <MemberAvatar
                key={m.id}
                ign={m.ign}
                src={m.profileImage}
                className="size-8 rounded-full ring-2 ring-card"
                textClassName="text-[9px]"
              />
            ))}
          </div>
          <div className="text-xs">
            <p className="font-semibold text-foreground">{members.length} Assigned</p>
            <p className="flex items-center gap-1 text-muted-foreground">
              <Crown className="size-3 text-primary" aria-hidden="true" /> {leader?.ign ?? 'No leader assigned'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={rosterId}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Roster <ChevronDown className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={rosterId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border bg-card/60"
          >
            {roster.length === 0 ? (
              <p className="px-6 py-5 text-sm text-muted-foreground">No members assigned to this squad yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {roster.map((m) => (
                  <li key={m.id}>
                    <Link
                      to={`/members/${m.id}`}
                      className="flex items-center gap-3 px-6 py-3 transition-colors hover:bg-secondary/60"
                    >
                      <MemberAvatar
                        ign={m.ign}
                        src={m.profileImage}
                        className="size-9 rounded-md"
                        textClassName="text-[10px]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                          {m.ign}
                          {m.id === squad.leaderId && (
                            <Crown className="size-3.5 text-primary" aria-label="Squad leader" />
                          )}
                        </span>
                        <span className="text-xs text-muted-foreground">{positionLabels[m.clanPosition]}</span>
                      </span>
                      <StatusDot active={m.playerStatus === 'active'} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
