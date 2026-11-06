import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useClanData } from '../../contexts/ClanDataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { VoidLogo } from '../brand/VoidLogo';
import { LinkButton } from '../common/LinkButton';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '../ui/Sheet';

export const publicNavLinks = [
  { to: '/about', label: 'About' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/members', label: 'Members' },
  { to: '/squads', label: 'Squads' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/history', label: 'History' },
  { to: '/gallery', label: 'Gallery' }
];

export function Navbar() {
  const { data } = useClanData();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { settings } = data;

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md transition-colors">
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
            className="lg:hidden text-foreground"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[300px] border-l border-border bg-background p-0">
          <SheetHeader className="border-b border-border/80 p-5">
            <SheetTitle className="flex items-center gap-3">
              <VoidLogo size={28} logoUrl={settings.logoUrl} />
              <span className="font-heading font-bold tracking-[0.2em]">{settings.clanName}</span>
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </SheetHeader>

          <div className="flex h-[calc(100vh-5rem)] flex-col justify-between p-4">
            <ul className="flex flex-col gap-1">
              {[{ to: '/', label: 'Home' }, ...publicNavLinks, { to: '/recruitment', label: 'Recruitment' }].map(
                (link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            <div className="border-t border-border/80 pt-4">
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <ShieldCheck className="size-4 text-primary" /> Admin Portal
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
