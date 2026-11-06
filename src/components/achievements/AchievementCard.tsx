import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Crown, Medal, Star, Swords, Trophy, type LucideIcon } from 'lucide-react';
import type { Achievement, AchievementCategory, Member } from '../../types/clan';
import { achievementCategoryLabels, formatDate } from '../../utils/format';
import { cn } from '../../utils/cn';

export const achievementIcons: Record<AchievementCategory, LucideIcon> = {
  victory: Swords,
  tournament: Medal,
  championship: Trophy,
  mvp: Crown,
  individual: Star,
  recognition: Award
};

interface AchievementCardProps {
  achievement: Achievement;
  member?: Member;
}

export function AchievementCard({ achievement, member }: AchievementCardProps) {
  const Icon = achievementIcons[achievement.category];
  const highlight = achievement.category === 'championship' || achievement.category === 'mvp';

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.18)]',
        highlight && 'border-primary/30 bg-card/90'
      )}
    >
      {achievement.imageUrl && (
        <div className="aspect-[16/9] overflow-hidden bg-muted/40">
          <img
            src={achievement.imageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'grid size-10 place-items-center rounded-lg border transition-colors',
              highlight
                ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_12px_rgba(167,139,250,0.3)]'
                : 'border-border bg-secondary text-foreground'
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>

          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {formatDate(achievement.date)}
          </span>
        </div>

        <p className="eyebrow mt-4 text-primary">{achievementCategoryLabels[achievement.category]}</p>
        <h3 className="mt-1 font-heading text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
          {achievement.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{achievement.description}</p>

        {member && (
          <Link
            to={`/members/${member.id}`}
            className="mt-auto inline-flex items-center gap-2 pt-4 font-mono text-xs uppercase tracking-wider text-foreground/80 transition-colors hover:text-primary"
          >
            <Crown className="size-3.5 text-primary" aria-hidden="true" /> {member.ign}
          </Link>
        )}
      </div>
    </article>
  );
}
