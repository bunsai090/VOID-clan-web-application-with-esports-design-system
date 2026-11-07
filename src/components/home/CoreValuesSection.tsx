import React from 'react';
import { Crosshair, Eye, Flame, Handshake, Shield, Target } from 'lucide-react';
import type { ClanSettings } from '../../types/clan';
import { CornerBrackets } from '../common/CornerBrackets';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

interface CoreValuesSectionProps {
  settings: ClanSettings;
}

const values = [
  {
    icon: Shield,
    title: 'Loyalty',
    text: 'We fight for the tag and for each other — standing together in victory and in defeat.'
  },
  {
    icon: Crosshair,
    title: 'Discipline',
    text: 'Calls are executed, rotations are planned, and personal egos stay behind at the drop zone.'
  },
  {
    icon: Handshake,
    title: 'Respect',
    text: 'Upholding integrity toward teammates, rivals, and the broader ROS REBORN V2 community.'
  },
  {
    icon: Flame,
    title: 'Drive',
    text: 'Every drop is a proving ground. Survival is never handed over — it is earned through combat.'
  }
];

export function CoreValuesSection({ settings }: CoreValuesSectionProps) {
  return (
    <section className="container py-20 md:py-24" aria-labelledby="core-values-heading">
      <SectionHeading
        eyebrow="Identity & Creed"
        title="Core Values"
        description="The tactical standard and competitive code every player wearing the [VOID] tag upholds."
      />

      {/* 4 Core Value Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06}>
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_25px_-5px_rgba(167,139,250,0.2)]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-widest text-primary">0{i + 1}</span>
                <span className="size-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
              </div>

              <div className="mt-5 grid size-11 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <v.icon className="size-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Mission & Vision Dual Tactical Cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal delay={0.24}>
          <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-7 md:p-8 transition-all duration-300 hover:border-primary/40 hover:bg-card hover:shadow-[0_0_20px_-5px_rgba(167,139,250,0.15)]">
            <CornerBrackets />
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Target className="size-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">Directive</p>
                <h4 className="font-heading text-lg font-bold text-foreground">Our Mission</h4>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {settings.mission ||
                'Build a disciplined, respectful clan where every member improves, competes and survives together.'}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-7 md:p-8 transition-all duration-300 hover:border-primary/40 hover:bg-card hover:shadow-[0_0_20px_-5px_rgba(167,139,250,0.15)]">
            <CornerBrackets />
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Eye className="size-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">Horizon</p>
                <h4 className="font-heading text-lg font-bold text-foreground">Our Vision</h4>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {settings.vision ||
                'Become one of the most respected and feared names in the competitive ROS REBORN V2 community.'}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

