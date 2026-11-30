import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Inbox, Trophy, UserCheck, UserMinus, Users, UsersRound, type LucideIcon } from "lucide-react";
import { useClanData } from "../../contexts/ClanDataContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { AdminPageHeader } from "../../components/admin/AdminPageHeader";
import { ApplicationStatusBadge } from "../../components/admin/ApplicationStatusBadge";
import { EmptyState } from "../../components/common/EmptyState";
import { ErrorState } from "../../components/common/ErrorState";
import { SampleDataNotice } from "../../components/common/SampleDataNotice";
import { Skeleton } from "../../components/ui/Skeleton";
import { formatDate } from "../../utils/format";
export function AdminOverview() {
  useDocumentTitle('Admin overview');
  const {
    data,
    loading,
    error,
    reload
  } = useClanData();
  const active = data.members.filter((m) => m.playerStatus === 'active').length;
  const pending = data.applications.filter((a) => a.status === 'pending').length;
  const stats: {
    label: string;
    value: number;
    icon: LucideIcon;
    to: string;
    highlight?: boolean;
  }[] = [{
    label: 'Total members',
    value: data.members.length,
    icon: Users,
    to: '/admin/members'
  }, {
    label: 'Active members',
    value: active,
    icon: UserCheck,
    to: '/admin/members'
  }, {
    label: 'Inactive members',
    value: data.members.length - active,
    icon: UserMinus,
    to: '/admin/members'
  }, {
    label: 'Squads',
    value: data.squads.length,
    icon: UsersRound,
    to: '/admin/squads'
  }, {
    label: 'Achievements',
    value: data.achievements.length,
    icon: Trophy,
    to: '/admin/achievements'
  }, {
    label: 'Pending applications',
    value: pending,
    icon: Inbox,
    to: '/admin/applications',
    highlight: pending > 0
  }];
  const recent = [...data.applications].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, 5);
  return <div className="mx-auto max-w-6xl">
      <AdminPageHeader title="Overview" description={`Status of ${data.settings.clanName} at a glance.`} actions={<SampleDataNotice />} />
      {error && <div className="mb-6"><ErrorState message={error} onRetry={reload} /></div>}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {stats.map((s) => <Link key={s.label} to={s.to} className={s.highlight ? 'group rounded-xl border border-primary/50 bg-primary/5 p-4 sm:p-5 transition-colors' : 'group rounded-xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-primary/40'}>
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-muted-foreground">{s.label}</span>
              <s.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
            </div>
            <div className="mt-3 sm:mt-4 font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              {loading ? <Skeleton className="h-8 w-14 sm:h-10 sm:w-16" /> : s.value}
            </div>
          </Link>)}
      </div>

      <section className="mt-10 rounded-xl border border-border bg-card" aria-labelledby="recent-apps">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 id="recent-apps" className="font-semibold">Recent applications</h2>
          <Link to="/admin/applications" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            View all <ArrowRight className="size-3.5" />
          </Link>
        </div>
        {loading ? <div className="space-y-3 p-5">
            {Array.from({
          length: 3
        }).map((_, i) => <Skeleton key={i} className="h-10" />)}
          </div> : recent.length === 0 ? <div className="p-5">
            <EmptyState icon={Inbox} title="No applications yet" description="New applications from the Recruitment page appear here." />
          </div> : <ul className="divide-y divide-border">
            {recent.map((a) => <li key={a.id} className="flex items-center gap-4 px-5 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{a.ign}</span>
                  <span className="block truncate text-xs text-muted-foreground">{a.contact}</span>
                </span>
                <span className="hidden font-mono text-xs text-muted-foreground sm:block">{formatDate(a.submittedAt)}</span>
                <ApplicationStatusBadge status={a.status} />
              </li>)}
          </ul>}
      </section>
    </div>;
}