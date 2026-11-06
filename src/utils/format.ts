import { format, isValid, parseISO } from 'date-fns';
import type {
  AchievementCategory,
  ApplicationStatus,
  ClanPosition,
  GalleryCategory,
  HistoryEventType,
  SquadStatus } from
'../types/clan';

export const positionLabels: Record<ClanPosition, string> = {
  leader: 'Clan Leader',
  co_leader: 'Co-Leader',
  officer: 'Officer',
  moderator: 'Moderator',
  member: 'Member'
};

export const positionOrder: ClanPosition[] = ['leader', 'co_leader', 'officer', 'moderator', 'member'];

export const squadStatusLabels: Record<SquadStatus, string> = {
  active: 'Active',
  recruiting: 'Recruiting',
  inactive: 'Inactive'
};

export const achievementCategoryLabels: Record<AchievementCategory, string> = {
  victory: 'Victory',
  tournament: 'Tournament',
  championship: 'Championship',
  mvp: 'MVP',
  individual: 'Individual',
  recognition: 'Recognition'
};

export const historyTypeLabels: Record<HistoryEventType, string> = {
  founding: 'Founding',
  battle: 'Battle',
  milestone: 'Milestone',
  growth: 'Growth'
};

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  gameplay: 'Gameplay',
  group: 'Group Photos',
  tournament: 'Tournament',
  matches: 'Memorable Matches',
  highlights: 'Player Highlights'
};

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
  pending: 'Pending',
  reviewing: 'Reviewing',
  approved: 'Approved',
  rejected: 'Rejected'
};

export function formatDate(value: string, pattern = 'MMM d, yyyy'): string {
  if (!value) return '—';
  const date = parseISO(value);
  return isValid(date) ? format(date, pattern) : value;
}

export function getYear(value: string): string {
  const date = parseISO(value);
  return isValid(date) ? format(date, 'yyyy') : 'Undated';
}

export function initials(name: string): string {
  const clean = name.replace(/[^a-zA-Z0-9 _]/g, '');
  const parts = clean.split(/[\s_]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase() || '??';
}

export function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function linesToList(value: string): string[] {
  return value.
  split('\n').
  map((l) => l.trim()).
  filter(Boolean);
}

export function listToLines(list: string[]): string {
  return list.join('\n');
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}