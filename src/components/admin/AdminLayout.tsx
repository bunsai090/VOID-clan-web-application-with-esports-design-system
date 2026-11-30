import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Crown,
  ExternalLink,
  History,
  Image,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Moon,
  Settings,
  Sun,
  Trophy,
  Users,
  UsersRound } from
'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { useClanData } from '../../contexts/ClanDataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { VoidLogo } from '../brand/VoidLogo';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle } from
'../ui/AlertDialog';
import { Button } from '../ui/Button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger } from
'../ui/Sidebar';

const navGroups = [
{
  label: 'Dashboard',
  items: [{ to: '/admin', label: 'Overview', icon: LayoutDashboard }]
},
{
  label: 'Clan',
  items: [
  { to: '/admin/members', label: 'Members', icon: Users },
  { to: '/admin/leadership', label: 'Leadership', icon: Crown },
  { to: '/admin/squads', label: 'Squads', icon: UsersRound }]

},
{
  label: 'Content',
  items: [
  { to: '/admin/achievements', label: 'Achievements', icon: Trophy },
  { to: '/admin/history', label: 'History', icon: History },
  { to: '/admin/gallery', label: 'Gallery', icon: Image }]

},
{
  label: 'Operations',
  items: [
  { to: '/admin/applications', label: 'Applications', icon: Inbox },
  { to: '/admin/settings', label: 'Settings', icon: Settings }]

}];


export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { session, signOut } = useAuth();
  const { data } = useClanData();
  const { theme, toggleTheme } = useTheme();
  const pending = data.applications.filter((a) => a.status === 'pending').length;
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isActive = (to: string) => to === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(to);

  const confirmSignOut = async () => {
    setLoggingOut(true);
    try {
      await signOut();
      toast.success('Signed out successfully. Built to survive.');
      setShowLogoutConfirm(false);
      navigate('/admin/login');
    } catch {
      toast.error('Failed to sign out');
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link to="/admin" className="flex items-center gap-3 px-2 py-1.5">
            <VoidLogo size={28} logoUrl={data.settings.logoUrl} />
            <span className="leading-none">
              <span className="block font-heading text-sm font-bold tracking-[0.2em]">{data.settings.clanName}</span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Admin console</span>
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          {navGroups.map((group) =>
          <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) =>
                <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton isActive={isActive(item.to)} onClick={() => navigate(item.to)}>
                        <item.icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                      {item.to === '/admin/applications' && pending > 0 && <SidebarMenuBadge>{pending}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>
        <SidebarFooter>
          <div className="rounded-lg border border-sidebar-border p-3">
            <p className="truncate text-xs font-medium">{session?.email}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Administrator</p>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setShowLogoutConfirm(true)}>
                <LogOut />
                <span>Sign out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 sm:gap-3 border-b border-border bg-background/80 px-3 sm:px-4 backdrop-blur md:px-6">
          <SidebarTrigger />
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Admin</span>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <div
              title={isSupabaseConfigured ? 'Connected to live Supabase cloud database' : 'Using browser local storage fallback'}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] font-mono">
              <span
                className={`size-2 rounded-full ${
                  isSupabaseConfigured
                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse'
                    : 'bg-amber-500'
                }`}
              />
              <span className="hidden sm:inline text-muted-foreground">
                {isSupabaseConfigured ? 'Supabase Live' : 'Local Storage'}
              </span>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <Link
              to="/"
              className="inline-flex h-8 items-center gap-1.5 sm:gap-2 rounded-lg px-2 sm:px-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              <ExternalLink className="size-3.5" /> <span className="hidden sm:inline">View site</span>
            </Link>
          </div>
        </header>
        <div className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </div>
      </SidebarInset>

      {/* Logout Confirmation Warning Modal */}
      <AlertDialog open={showLogoutConfirm} onOpenChange={(open) => !loggingOut && setShowLogoutConfirm(open)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <LogOut className="size-5 text-destructive" />
              Sign out of Admin Console?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Sigurado ka ba na gusto mong mag-log out? Magtatapos ang iyong active admin session at kailangan mong mag-sign in muli upang makapag-manage ng clan records.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowLogoutConfirm(false)} disabled={loggingOut}>
              Cancel
            </AlertDialogCancel>
            <Button variant="destructive" onClick={confirmSignOut} disabled={loggingOut}>
              {loggingOut && <Loader2 className="mr-2 size-4 animate-spin" />} Confirm Sign Out
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>);

}