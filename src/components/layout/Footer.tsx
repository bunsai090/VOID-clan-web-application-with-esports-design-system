import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, MessageCircle, ShieldCheck } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { VoidLogo } from '../brand/VoidLogo';
import { SampleDataNotice } from '../common/SampleDataNotice';
import { publicNavLinks } from './Navbar';

export function Footer() {
  const { data } = useClanData();
  const { settings } = data;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-background/95 transition-colors">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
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

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{settings.tagline}</p>

          <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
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

        {/* Community & Admin Access */}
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

      {/* Bottom Legal & Placeholder Notice Bar */}
      <div className="border-t border-border/80">
        <div className="container flex flex-col gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {year} {settings.clanName}. All rights reserved. Competitive community project.</p>
          <SampleDataNotice />
        </div>
      </div>
    </footer>
  );
}
