import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Github, MessageCircle, ShieldCheck } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { VoidLogo } from '../brand/VoidLogo';
import { SampleDataNotice } from '../common/SampleDataNotice';
import { publicNavLinks } from './Navbar';

export function Footer() {
  const { data } = useClanData();
  const { settings } = data;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-background text-foreground transition-colors">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group">
              <VoidLogo
                size={36}
                logoUrl={settings.logoUrl}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-heading text-xl font-bold tracking-[0.25em] text-foreground transition-colors group-hover:text-primary">
                {settings.clanName}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{settings.tagline}</p>

            <div className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>{settings.clanName} Clan • Official Community</span>
            </div>
          </div>

          {/* Explore Navigation Links */}
          <nav aria-label="Footer Navigation">
            <h2 className="eyebrow mb-4 text-foreground/90">Explore</h2>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {[...publicNavLinks, { to: '/recruitment', label: 'Recruitment' }].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Community & Operations */}
          <div>
            <h2 className="eyebrow mb-4 text-foreground/90">Community & Operations</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={settings.socialLinks.discord}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" /> Official Discord
                </a>
              </li>
              <li>
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Facebook className="size-4 text-primary" aria-hidden="true" /> Facebook Community
                </a>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <ShieldCheck className="size-4 text-primary" aria-hidden="true" /> Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Unified Bottom Bar — nag-iisang footer, walang hiwalay na box */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/50 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span>© {year} {settings.clanName}.</span>
            <span className="text-border">•</span>
            <span className="text-muted-foreground">Developed by</span>
            <a
              href="https://github.com/bunsai090"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              <Github className="size-3 text-primary" aria-hidden="true" />
              <span>bunsai090</span>
            </a>
            <span className="text-border">•</span>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MessageCircle className="size-3 text-[#5865F2]" aria-hidden="true" />
              <span>Discord: <strong className="font-semibold text-primary">bunsai0969</strong></span>
            </span>
          </div>

          <SampleDataNotice />
        </div>
      </div>
    </footer>
  );
}
