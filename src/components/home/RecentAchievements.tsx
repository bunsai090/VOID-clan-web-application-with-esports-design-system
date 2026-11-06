import React from 'react';
import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';
import type { Achievement, Member } from '../../types/clan';
import { formatDate } from '../../utils/format';
import { AchievementCard } from '../achievements/AchievementCard';
import { MemberAvatar } from '../common/MemberAvatar';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { Skeleton } from '../ui/Skeleton';

interface RecentAchievementsProps {
  achievements: Achievement[];
  members: Member[];
  loading: boolean;
}

export function RecentAchievements({ achievements, members, loading }: RecentAchievementsProps) {
  const sorted = [...achievements].sort((a, b) => b.date.localeCompare(a.date));
  const recent = sorted.filter((a) => a.category !== 'mvp').slice(0, 3);
  const mvps = sorted.filter((a) => a.category === 'mvp').slice(0, 3);
  const findMember = (id: string | null) => members.find((m) => m.id === id);

  return (
    <section className="container py-24" aria-label="Recent achievements">
      <SectionHeading eyebrow="Honors" title="Recent Achievements" action={{ label: 'All achievements', to: '/achievements' }} />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1fr_0.9fr]">
        {loading ?
        Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-xl" />) :

        <>
            {recent.map((a, i) =>
          <Reveal key={a.id} delay={i * 0.05}>
                <AchievementCard achievement={a} member={findMember(a.memberId)} />
              </Reveal>
          )}
            <Reveal delay={0.15}>
              <aside className="flex h-full flex-col rounded-xl border border-primary/30 bg-primary/5 p-5">
                <p className="eyebrow flex items-center gap-2 text-primary">
                  <Crown className="size-3.5" aria-hidden="true" /> MVP Players
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {mvps.length === 0 && <li className="text-sm text-muted-foreground">No MVP awards yet.</li>}
                  {mvps.map((a) => {
                  const m = findMember(a.memberId);
                  return (
                    <li key={a.id}>
                        <Link
                        to={m ? `/members/${m.id}` : '/achievements'}
                        className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5 transition-colors hover:border-primary/50">
                        
                          <MemberAvatar ign={m?.ign ?? '??'} src={m?.profileImage} className="size-10 rounded-md" textClassName="text-xs" />
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-medium">{m?.ign ?? 'Unassigned'}</span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {a.title} · {formatDate(a.date, 'MMM yyyy')}
                            </span>
                          </span>
                        </Link>
                      </li>);

                })}
                </ul>
              </aside>
            </Reveal>
          </>
        }
      </div>
    </section>);

}