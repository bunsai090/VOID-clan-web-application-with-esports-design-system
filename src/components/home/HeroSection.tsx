import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import type { ClanSettings } from '../../types/clan';
import { VoidLogo } from '../brand/VoidLogo';
import { LinkButton } from '../common/LinkButton';

const HERO_IMAGE = '/2f968bf2-75bc-47a6-a8ae-83d3e415b186.jpg';
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ settings }: { settings: ClanSettings }) {
  const [first, ...rest] = settings.slogan.split('. ');

  return (
    <section
      className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-border"
      aria-labelledby="hero-title"
    >
      {/* Background Graphic & Ambient Glow Layers */}
      <img
        src={HERO_IMAGE}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60 dark:opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-background/70 backdrop-blur-[2px]" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/60 to-background/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container py-20 md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* VOID Crest Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-full bg-primary/20 blur-xl" aria-hidden="true" />
            <VoidLogo size={72} logoUrl={settings.logoUrl} className="relative drop-shadow-[0_0_25px_rgba(167,139,250,0.35)]" />
          </motion.div>

          {/* Eyebrow & Status Ticker */}
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary backdrop-blur-sm">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
              {settings.game}
            </span>
            <span className="font-mono text-xs text-muted-foreground/50">/</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Est. {settings.foundingDate || 'Unknown'}
            </span>
          </motion.div>

          {/* Slogan & Hero Headline */}
          <motion.h1
            id="hero-title"
            className="display mt-6 text-4xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease }}
          >
            {first}
            {rest.length > 0 && '.'}
            <br />
            <span className="bg-gradient-to-r from-primary via-purple-300 to-primary bg-clip-text text-transparent">
              {rest.join('. ')}
            </span>
          </motion.h1>

          {/* Tagline / Subtitle */}
          <motion.p
            className="mt-6 font-heading text-lg font-medium text-foreground/90 sm:text-xl md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease }}
          >
            {settings.tagline}
          </motion.p>

          {/* Clan Mission Description */}
          <motion.p
            className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease }}
          >
            {settings.description}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35, ease }}
          >
            <LinkButton
              to="/members"
              size="xl"
              variant="outline"
              className="border-border/80 bg-card/60 backdrop-blur hover:border-primary/50 hover:bg-secondary/80"
            >
              <Users className="size-4" /> View Members
            </LinkButton>
            <LinkButton
              to="/recruitment"
              size="xl"
              className="bg-primary text-primary-foreground shadow-[0_0_20px_-3px_rgba(167,139,250,0.4)] hover:bg-primary/90"
            >
              Join {settings.clanName} <ArrowRight className="size-4" />
            </LinkButton>
          </motion.div>

          {/* Clan Badge Bar */}
          <motion.div
            className="mt-12 flex items-center gap-3 border-t border-border/60 pt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.42 }}
          >
            <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
            <span>Official Community • Competitive Esports Standard</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
