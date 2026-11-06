import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { ClanSettings } from '../../types/clan';
import { CornerBrackets } from '../common/CornerBrackets';
import { LinkButton } from '../common/LinkButton';
import { Reveal } from '../common/Reveal';

export function RecruitBanner({ settings }: {settings: ClanSettings;}) {
  return (
    <section className="container py-24" aria-labelledby="recruit-heading">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-14 md:px-14 md:py-20">
          <div className="absolute inset-0 bg-grid" aria-hidden="true" />
          <div className="absolute inset-0 hero-glow" aria-hidden="true" />
          <CornerBrackets />
          <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-2 text-primary">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" /> Recruitment open
              </p>
              <h2 id="recruit-heading" className="display mt-4 text-4xl md:text-6xl">
                Think you can <span className="text-primary">survive?</span>
              </h2>
              <p className="mt-5 text-muted-foreground">
                {settings.clanName} is looking for disciplined players who communicate, adapt and fight for their squad. Apply in
                under three minutes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={settings.socialLinks.discord}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background/40 px-6 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-secondary">
                
                <MessageCircle className="size-4" aria-hidden="true" /> Join our community
              </a>
              <LinkButton to="/recruitment" size="xl">
                Apply now <ArrowRight />
              </LinkButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>);

}