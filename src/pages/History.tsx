import React from 'react';
import { Flag, Rocket, Swords, TrendingUp, History as HistoryIcon, type LucideIcon } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { cn } from '../utils/cn';
import { Skeleton } from '../components/ui/Skeleton';
import type { HistoryEventType } from '../types/clan';
import { formatDate, historyTypeLabels } from '../utils/format';

const typeIcons: Record<HistoryEventType, LucideIcon> = {
  founding: Flag,
  battle: Swords,
  milestone: Rocket,
  growth: TrendingUp
};

export function History() {
  useDocumentTitle('History');
  const { data, loading, error, reload } = useClanData();
  const events = [...data.history].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader
        eyebrow="Chronicle"
        title="Clan History"
        description="From the first drop to the latest milestone — the moments that built VOID."
      />

      <section className="container py-16" aria-label="Timeline">
        {error && <ErrorState message={error} onRetry={reload} />}

        {loading ? (
          <div className="mx-auto max-w-3xl space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <EmptyState
            icon={HistoryIcon}
            title="No history recorded yet"
            description="Timeline entries added by admins will appear here."
          />
        ) : (
          <ol className="relative mx-auto max-w-5xl">
            <span
              className="absolute bottom-0 left-4 top-0 w-px bg-border md:left-1/2"
              aria-hidden="true"
            />
            {events.map((e, i) => {
              const Icon = typeIcons[e.eventType];
              const right = i % 2 === 1;

              return (
                <li
                  key={e.id}
                  className="relative pb-12 pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  <span
                    className="absolute left-4 top-1 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-primary/50 bg-background shadow-[0_0_12px_rgba(167,139,250,0.3)] md:left-1/2"
                    aria-hidden="true"
                  >
                    <Icon className="size-3.5 text-primary" />
                  </span>

                  <Reveal className={cn(right ? 'md:col-start-2' : 'md:col-start-1 md:text-right')}>
                    <article className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_0_20px_-3px_rgba(167,139,250,0.15)]">
                      {e.imageUrl && (
                        <img
                          src={e.imageUrl}
                          alt=""
                          loading="lazy"
                          className="aspect-[16/8] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-3">
                          <span className="eyebrow text-primary">
                            {historyTypeLabels[e.eventType]}
                          </span>
                          <time
                            dateTime={e.date}
                            className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                          >
                            {formatDate(e.date)}
                          </time>
                        </div>
                        <h2 className="mt-3 font-heading text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                          {e.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {e.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </>
  );
}
