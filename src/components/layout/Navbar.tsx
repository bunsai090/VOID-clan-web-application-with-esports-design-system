import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Clock,
  Crosshair,
  Home,
  ImageIcon,
  Menu,
  MessageCircle,
  Moon,
  Shield,
  ShieldCheck,
  Sun,
  Trophy,
  UserPlus,
  Users,
  X
} from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { VoidLogo } from '../brand/VoidLogo';
import { LinkButton } from '../common/LinkButton';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '../ui/Sheet';

export const publicNavLinks = [
  { to: '/leadership', label: 'Leadership', icon: Shield },
  { to: '/members', label: 'Members', icon: Users },
  { to: '/squads', label: 'Squads', icon: Crosshair },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
  { to: '/history', label: 'History', icon: Clock },
  { to: '/gallery', label: 'Gallery', icon: ImageIcon }
];

export function Navbar() {
  const { data } = useClanData();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { settings } = data;

  const mobileLinks = [
    { to: '/', label: 'Home', icon: Home, end: true },
    ...publicNavLinks,
    { to: '/recruitment', label: 'Recruitment', icon: UserPlus }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md transition-colors">
      <nav className="container flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <VoidLogo
            size={32}
            logoUrl={settings.logoUrl}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-base font-bold tracking-[0.22em] text-foreground transition-colors group-hover:text-primary">
              {settings.clanName}
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground sm:block">
              {settings.game}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {publicNavLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-md px-3.5 py-2 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-2 -bottom-[17px] h-0.5 rounded-full bg-primary shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Action Icons & Buttons */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="text-muted-foreground hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <LinkButton
            to="/recruitment"
            size="lg"
            className="hidden sm:inline-flex bg-primary font-medium text-primary-foreground shadow-[0_0_15px_-3px_rgba(167,139,250,0.35)] hover:bg-primary/90"
          >
            Join VOID
          </LinkButton>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground hover:bg-secondary/60 active:scale-90 transition-all duration-200"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Open navigation menu"
          >
            <Menu className="size-5 transition-transform duration-200 hover:rotate-90" />
          </Button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Sheet — 100% Solid & Opaque */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex h-full w-[88vw] max-w-[320px] flex-col border-l border-border bg-[#101116] p-0 text-foreground shadow-2xl"
        >
          {/* Drawer Header */}
          <SheetHeader className="flex flex-row items-center justify-between border-b border-border/80 p-5">
            <SheetTitle className="flex items-center gap-3">
              <VoidLogo size={28} logoUrl={settings.logoUrl} />
              <div className="flex flex-col text-left">
                <span className="font-heading text-sm font-bold tracking-[0.2em] text-foreground">
                  {settings.clanName}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-primary">
                  {settings.game}
                </span>
              </div>
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-8 place-items-center rounded-lg border border-border/80 bg-secondary/60 text-muted-foreground transition-all duration-150 hover:bg-secondary hover:text-foreground active:scale-90"
              aria-label="Close menu"
            >
              <X className="size-4" />
            </button>
          </SheetHeader>

          {/* Drawer Links List */}
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
            <ul className="flex flex-col gap-1.5">
              {mobileLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all',
                          isActive
                            ? 'border border-primary/40 bg-primary/15 font-semibold text-primary shadow-[0_0_12px_-2px_rgba(167,139,250,0.3)]'
                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <IconComponent
                            className={cn('size-4 shrink-0', isActive ? 'text-primary' : 'text-muted-foreground')}
                          />
                          <span className="flex-1">{link.label}</span>
                          {isActive && (
                            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            {/* Mobile CTAs & Operations */}
            <div className="mt-6 space-y-3 border-t border-border/80 pt-4">
              <Link
                to="/recruitment"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 font-medium text-sm text-primary-foreground shadow-[0_0_15px_-3px_rgba(167,139,250,0.4)] transition-all hover:bg-primary/90"
              >
                <UserPlus className="size-4" />
                <span>Join {settings.clanName}</span>
              </Link>

              <div className="flex flex-col gap-1 pt-1">
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                >
                  <ShieldCheck className="size-4 text-primary" />
                  <span>Admin Portal</span>
                </Link>

                <a
                  href={settings.socialLinks.discord}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs tracking-wider text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                >
                  <MessageCircle className="size-4 text-[#5865F2]" />
                  <span>Discord: <strong className="text-primary font-normal">bunsai0969</strong></span>
                </a>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
