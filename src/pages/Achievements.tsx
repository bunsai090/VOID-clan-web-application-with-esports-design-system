import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AchievementCard, achievementIcons } from '../components/achievements/AchievementCard';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { cn } from '../utils/cn';
import { Skeleton } from '../components/ui/Skeleton';
import type { AchievementCategory } from '../types/clan';
import { achievementCategoryLabels, formatDate, getYear } from '../utils/format';

const categories = Object.keys(achievementCategoryLabels) as AchievementCategory[];

export function Achievements() {
  useDocumentTitle('Achievements');
  const { data, loading, error, reload } = useClanData();
  const [category, setCategory] = useState<AchievementCategory | 'all'>('all');

  const sorted = [...data.achievements].sort((a, b) => b.date.localeCompare(a.date));
  const visible = category === 'all' ? sorted : sorted.filter((a) => a.category === category);
  const byYear = visible.reduce<Record<string, typeof visible>>((acc, a) => {
    const y = getYear(a.date);
    (acc[y] ??= []).push(a);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort((a, b) => b.localeCompare(a));
  const findMember = (id: string | null) => data.members.find((m) => m.id === id);

  return (
    <>
      <PageHeader eyebrow="Trophy room" title="Achievements" description="Victories, championships, MVP awards and the recognitions that define the clan.">
        <div className="flex flex-wrap gap-6">
          {(['championship', 'victory', 'mvp'] as AchievementCategory[]).map((c) => {
            const Icon = achievementIcons[c];
            return (
              <div key={c} className="flex items-center gap-3">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <span className="font-heading text-2xl font-bold">{loading ? '—' : data.achievements.filter((a) => a.category === c).length}</span>
                <span className="eyebrow">{achievementCategoryLabels[c]}</span>
              </div>);

          })}
        </div>
      </PageHeader>

      <section className="container py-12" aria-label="Achievement list">
        <div role="tablist" aria-label="Filter by category" className="mb-10 flex gap-2 overflow-x-auto pb-1">
          {(['all', ...categories] as const).map((c) =>
          <button
            key={c}
            role="tab"
            aria-selected={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              'h-9 shrink-0 rounded-lg border px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              category === c ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
            )}>
            
              {c === 'all' ? 'All' : achievementCategoryLabels[c]}
            </button>
          )}
        </div>

        {error && <ErrorState message={error} onRetry={reload} />}

        {loading ?
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) =>
          <Skeleton key={i} className="h-64 rounded-xl" />
          )}
          </div> :
        visible.length === 0 ?
        <EmptyState icon={Trophy} title="No achievements in this category" description="Try another category or check back after the next match." /> :

        <div className="space-y-16">
            {years.map((year) =>
          <div key={year} className="grid gap-6 lg:grid-cols-[120px_1fr]">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <h2 className="font-heading text-4xl font-bold text-primary">{year}</h2>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{byYear[year].length} entries</p>
                </div>
                <div className="relative border-l border-border pl-6 lg:pl-8">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {byYear[year].map((a, i) =>
                <Reveal key={a.id} delay={i * 0.04}>
                        <div className="relative h-full">
                          <span className="sr-only">{formatDate(a.date)}</span>
                          <AchievementCard achievement={a} member={findMember(a.memberId)} />
                        </div>
                      </Reveal>
                )}
                  </div>
                </div>
              </div>
          )}
          </div>
        }
      </section>
    </>);

}