import React from 'react';
import { Info } from 'lucide-react';
import { Skeleton } from '../ui/Skeleton';

interface StatItem {
  label: string;
  value: string;
  sublabel?: string;
}

interface OverviewStatsProps {
  loading: boolean;
  stats: StatItem[];
}

export function OverviewStats({ loading, stats }: OverviewStatsProps) {
  return (
    <section aria-label="Clan overview" className="border-b border-border bg-card/40 backdrop-blur-sm">
      <div className="container">
        {/* Metric Counters Grid */}
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={[
                'flex flex-col justify-center gap-1.5 px-4 py-8 sm:px-6 md:py-10',
                i % 2 === 1 ? 'border-l border-border' : '',
                i >= 2 ? 'border-t border-border lg:border-t-0' : '',
                i === 2 ? 'lg:border-l' : '',
                i === 3 ? 'lg:border-l' : ''
              ].join(' ')}
            >
              <dt className="eyebrow order-2 text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {loading ? (
                  <Skeleton className="h-10 w-24 rounded-md" />
                ) : (
                  <span className="tabular-nums">{stat.value}</span>
                )}
              </dd>
              {stat.sublabel && (
                <span className="order-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                  {stat.sublabel}
                </span>
              )}
            </div>
          ))}
        </dl>

        {/* Concept Preview Notice Ticker */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-border/60 py-3.5 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80 sm:text-[11px]">
            VOID CLAN <span className="text-primary">•</span> OFFICIAL COMMUNITY WEBSITE
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <Info className="size-3 text-primary" aria-hidden="true" />
            Concept preview — sample figures & founding info are placeholders
          </p>
        </div>
      </div>
    </section>
  );
}
