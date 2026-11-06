import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crosshair, Eye, Flame, Handshake, Shield, Target } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CornerBrackets } from '../components/common/CornerBrackets';
import { MemberAvatar } from '../components/common/MemberAvatar';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { formatDate } from '../utils/format';

const ABOUT_IMAGE = '/09fedc39-9c61-40f8-8eb9-57033151eda3.jpg';

const coreValues = [
  { icon: Shield, title: 'Loyalty', text: 'We fight for the tag and for each other — in wins and in losses.' },
  { icon: Crosshair, title: 'Discipline', text: 'Calls are followed, rotations are planned, egos stay at the drop zone.' },
  { icon: Handshake, title: 'Respect', text: 'Toward teammates, opponents and the wider Rules of Survival community.' },
  { icon: Flame, title: 'Drive', text: 'Every match is a chance to improve. Survival is earned, not given.' }
];

export function About() {
  useDocumentTitle('About');
  const { data } = useClanData();
  const { settings, history, members } = data;
  const timelinePreview = [...history].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`About ${settings.clanName}`}
        title="Built to survive."
        description={settings.description}
      />

      {/* Origin Story & Key Statistics */}
      <section className="container grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <img
              src={ABOUT_IMAGE}
              alt="A VOID squad advancing through fog"
              className="aspect-[4/5] w-full object-cover"
            />
            <CornerBrackets />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="eyebrow mb-3 text-primary">Origins & Background</p>
          <h2 className="display text-3xl md:text-5xl">Where {settings.clanName} began</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{settings.background}</p>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {[
              ['Founded', settings.foundingDate || 'Unknown'],
              ['Game', settings.game],
              ['Clan Tag', `[${settings.clanTag}]`],
              ['Active Roster', `${members.length} players`]
            ].map(([label, value]) => (
              <div key={label} className="bg-card p-5">
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-2 font-heading text-lg font-bold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-card/30">
        <div className="container grid gap-6 py-20 md:grid-cols-2">
          {[
            { icon: Target, label: 'Mission', text: settings.mission },
            { icon: Eye, label: 'Vision', text: settings.vision }
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 0.06}>
              <article className="group relative h-full rounded-2xl border border-border bg-card p-8 md:p-10 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.15)]">
                <CornerBrackets />
                <div className="grid size-12 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary shadow-sm">
                  <item.icon className="size-6" aria-hidden="true" />
                </div>
                <h2 className="display mt-6 text-2xl font-bold text-foreground">Our {item.label}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="container py-20">
        <SectionHeading
          eyebrow="Identity"
          title="Core Values"
          description="The competitive code every player wearing the tag lives by."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <article className="group h-full rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_20px_-3px_rgba(167,139,250,0.15)]">
                <span className="font-mono text-xs font-bold text-primary">0{i + 1}</span>
                <v.icon className="mt-5 size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founders & History Summary */}
      <section className="border-y border-border bg-card/30">
        <div className="container grid gap-16 py-20 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Origins" title="Founders" />
            <ul className="space-y-3">
              {settings.founders.map((name) => {
                const m = members.find((x) => x.ign === name);
                return (
                  <li key={name}>
                    <Link
                      to={m ? `/members/${m.id}` : '/members'}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_0_15px_-3px_rgba(167,139,250,0.15)]"
                    >
                      <MemberAvatar
                        ign={name}
                        src={m?.profileImage}
                        className="size-12 rounded-lg"
                        textClassName="text-sm"
                      />
                      <span className="flex-1 min-w-0">
                        <span className="block truncate font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                          {name}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          Founding Member
                        </span>
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-primary" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="Timeline"
              title="History Summary"
              action={{ label: 'Full history', to: '/history' }}
            />
            <ol className="relative space-y-6 border-l border-border pl-6">
              {timelinePreview.map((e) => (
                <li key={e.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 size-2 rounded-full bg-primary ring-4 ring-background"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {formatDate(e.date)}
                  </p>
                  <h3 className="mt-1 font-heading font-semibold text-foreground">{e.title}</h3>
                </li>
              ))}
            </ol>
            <Link
              to="/history"
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary hover:underline"
            >
              Explore the full chronicle <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
