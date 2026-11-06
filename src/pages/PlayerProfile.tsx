import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  Crosshair,
  Facebook,
  Gamepad2,
  MessageCircle,
  Shield,
  Trophy,
  Users,
  Youtube,
  type LucideIcon
} from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AchievementCard } from '../components/achievements/AchievementCard';
import { CornerBrackets } from '../components/common/CornerBrackets';
import { EmptyState } from '../components/common/EmptyState';
import { LinkButton } from '../components/common/LinkButton';
import { MemberAvatar } from '../components/common/MemberAvatar';
import { StatusDot } from '../components/common/StatusDot';
import { Skeleton } from '../components/ui/Skeleton';
import { formatDate, positionLabels } from '../utils/format';

interface ProfileDetail {
  icon: LucideIcon;
  label: string;
  value: string;
}

export function PlayerProfile() {
  const { memberId } = useParams();
  const { data, loading } = useClanData();
  const member = data.members.find((m) => m.id === memberId);

  useDocumentTitle(member ? `${member.ign} — Profile` : 'Player Profile');

  if (loading) {
    return (
      <div className="container grid gap-10 py-16 lg:grid-cols-[380px_1fr]">
        <Skeleton className="aspect-square rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-14 w-72" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="container py-24">
        <EmptyState
          icon={Users}
          title="Player not found"
          description="This player doesn't exist or has been removed from the roster."
          action={
            <LinkButton to="/members" variant="outline">
              Back to members
            </LinkButton>
          }
        />
      </div>
    );
  }

  const squad = data.squads.find((s) => s.id === member.squadId);
  const achievements = data.achievements
    .filter((a) => a.memberId === member.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const details: ProfileDetail[] = [
    {
      icon: Shield,
      label: 'Position',
      value: positionLabels[member.clanPosition]
    },
    {
      icon: Users,
      label: 'Squad',
      value: squad?.name ?? 'Unassigned'
    },
    {
      icon: CalendarDays,
      label: 'Joined',
      value: formatDate(member.joinDate)
    },
    {
      icon: Crosshair,
      label: 'Favorite weapon',
      value: member.favoriteWeapon || 'Not provided'
    },
    {
      icon: Gamepad2,
      label: 'Playstyle',
      value: member.playstyle || 'Not provided'
    }
  ];

  const socials = [
    { key: 'discord', icon: MessageCircle, label: 'Discord', url: member.socialLinks.discord },
    { key: 'facebook', icon: Facebook, label: 'Facebook', url: member.socialLinks.facebook },
    { key: 'youtube', icon: Youtube, label: 'YouTube', url: member.socialLinks.youtube },
    { key: 'tiktok', icon: MessageCircle, label: 'TikTok', url: member.socialLinks.tiktok }
  ].filter((s) => s.url);

  return (
    <article className="min-h-screen">
      {/* Profile Header Hero */}
      <div className="relative overflow-hidden border-b border-border bg-card/20">
        <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="absolute inset-0 hero-glow opacity-75" aria-hidden="true" />

        <div className="container relative py-10 md:py-16">
          <Link
            to="/members"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> All members
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr] lg:items-end xl:grid-cols-[380px_1fr]">
            {/* Player Avatar with HUD styling */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <MemberAvatar ign={member.ign} src={member.profileImage} className="w-full" textClassName="text-7xl" />
              <CornerBrackets />
            </div>

            {/* Profile Summary & Badges */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  [{data.settings.clanTag}]
                </span>
                <span className="rounded-md border border-border bg-secondary/70 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {squad?.name ?? 'Independent'}
                </span>
                <StatusDot active={member.playerStatus === 'active'} />
              </div>

              <h1 className="display mt-4 break-words text-4xl sm:text-6xl md:text-7xl">
                {member.ign}
              </h1>

              <p className="mt-2 text-lg font-semibold text-primary">
                {positionLabels[member.clanPosition]}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {member.biography}
              </p>

              {/* Combat Tag Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {member.favoriteWeapon && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/60 px-3 py-1 font-mono text-xs text-foreground/90">
                    <Crosshair className="size-3.5 text-primary" /> {member.favoriteWeapon}
                  </span>
                )}
                {member.playstyle && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/60 px-3 py-1 font-mono text-xs text-foreground/90">
                    <Gamepad2 className="size-3.5 text-primary" /> {member.playstyle}
                  </span>
                )}
              </div>

              {/* Social links */}
              {socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social links">
                  {socials.map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm transition-colors hover:border-primary/50 hover:bg-secondary"
                      >
                        <s.icon className="size-4 text-primary" aria-hidden="true" /> {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details & Achievements Grid */}
      <div className="container grid gap-12 py-16 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
        <aside className="space-y-8">
          <div>
            <h2 className="eyebrow mb-4">Player Details</h2>
            <dl className="divide-y divide-border rounded-xl border border-border bg-card">
              {details.map((d) => (
                <div key={d.label} className="flex items-center gap-3 p-4">
                  <d.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <dt className="text-sm text-muted-foreground">{d.label}</dt>
                  <dd
                    className={
                      d.value === 'Not provided'
                        ? 'ml-auto text-right text-sm text-muted-foreground/70'
                        : 'ml-auto text-right text-sm font-medium'
                    }
                  >
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Admin Verified Statistics Module */}
          {member.stats.length > 0 && (
            <section aria-labelledby="stats-heading">
              <h2 id="stats-heading" className="eyebrow mb-4 flex items-center gap-2">
                <BarChart3 className="size-3.5 text-primary" aria-hidden="true" /> Verified Statistics
              </h2>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
                {member.stats.map((s) => (
                  <div key={s.label} className="bg-card p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </dt>
                    <dd className="mt-1 font-heading text-2xl font-bold tabular-nums text-foreground">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Verified by clan administrators
              </p>
            </section>
          )}
        </aside>

        {/* Player Achievements */}
        <section aria-labelledby="achievements-heading">
          <div className="mb-6 flex items-center justify-between border-b border-border/80 pb-4">
            <h2 id="achievements-heading" className="font-heading text-xl font-bold tracking-tight">
              Personal Honors & Victories
            </h2>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {achievements.length} Total
            </span>
          </div>

          {achievements.length === 0 ? (
            <EmptyState
              icon={Trophy}
              title="No achievements recorded yet"
              description="Official honors and tournament recognitions assigned to this player will be cataloged here."
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((a) => (
                <AchievementCard key={a.id} achievement={a} />
              ))}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
