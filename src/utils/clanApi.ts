/**
 * VOID data layer.
 *
 * Every page reads and writes clan data ONLY through these functions.
 * Today they persist to localStorage. To go live, re-implement each function
 * with the Supabase client (see docs/supabase-schema.md) — signatures stay the same.
 */
import { sampleAchievements } from '../data/achievements';
import { sampleApplications } from '../data/applications';
import { sampleGallery } from '../data/gallery';
import { sampleHistory } from '../data/history';
import { sampleMembers } from '../data/members';
import { sampleSettings } from '../data/settings';
import { sampleSquads } from '../data/squads';
import type {
  Application,
  ClanDatabase,
  ClanSettings,
  CollectionItem,
  CollectionKey } from
'../types/clan';
import { createId } from './format';

const DB_KEY = 'void-clan-db-v1';
const SESSION_KEY = 'void-admin-session';
const LATENCY_MS = 350;

export const DEMO_CREDENTIALS = {
  email: 'admin@void.gg',
  password: 'void-admin'
};

export interface AdminSession {
  email: string;
  signedInAt: string;
}

function wait(ms = LATENCY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function seedDatabase(): ClanDatabase {
  return JSON.parse(
    JSON.stringify({
      members: sampleMembers,
      squads: sampleSquads,
      achievements: sampleAchievements,
      history: sampleHistory,
      gallery: sampleGallery,
      applications: sampleApplications,
      settings: sampleSettings
    })
  ) as ClanDatabase;
}

function readDatabase(): ClanDatabase {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    const seeded = seedDatabase();
    writeDatabase(seeded);
    return seeded;
  }
  try {
    const parsed = JSON.parse(raw) as ClanDatabase;
    return { ...seedDatabase(), ...parsed, settings: { ...sampleSettings, ...parsed.settings } };
  } catch {
    const seeded = seedDatabase();
    writeDatabase(seeded);
    return seeded;
  }
}

function writeDatabase(db: ClanDatabase) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    throw new Error('Browser storage is full. Remove some uploaded images and try again.');
  }
}

export async function fetchDatabase(): Promise<ClanDatabase> {
  await wait();
  return readDatabase();
}

export async function upsertRecord<K extends CollectionKey>(
key: K,
record: CollectionItem<K>)
: Promise<ClanDatabase> {
  await wait(250);
  const db = readDatabase();
  const list = db[key] as CollectionItem<K>[];
  const exists = list.some((item) => item.id === record.id);
  const next = exists ?
  list.map((item) => item.id === record.id ? record : item) :
  [record, ...list];
  const updated = { ...db, [key]: next } as ClanDatabase;
  writeDatabase(updated);
  return updated;
}

export async function deleteRecord(key: CollectionKey, id: string): Promise<ClanDatabase> {
  await wait(250);
  const db = readDatabase();
  let updated = { ...db, [key]: (db[key] as {id: string;}[]).filter((item) => item.id !== id) } as ClanDatabase;

  // Mirror the ON DELETE SET NULL foreign keys from the SQL schema.
  if (key === 'members') {
    updated = {
      ...updated,
      squads: updated.squads.map((s) => s.leaderId === id ? { ...s, leaderId: null } : s),
      achievements: updated.achievements.map((a) => a.memberId === id ? { ...a, memberId: null } : a)
    };
  }
  if (key === 'squads') {
    updated = {
      ...updated,
      members: updated.members.map((m) => m.squadId === id ? { ...m, squadId: null } : m)
    };
  }
  writeDatabase(updated);
  return updated;
}

export async function updateSettings(settings: ClanSettings): Promise<ClanDatabase> {
  await wait(250);
  const updated = { ...readDatabase(), settings };
  writeDatabase(updated);
  return updated;
}

export async function resetDatabase(): Promise<ClanDatabase> {
  await wait();
  const seeded = seedDatabase();
  writeDatabase(seeded);
  return seeded;
}

export type ApplicationInput = Omit<Application, 'id' | 'status' | 'submittedAt'>;

/** Public insert — anyone can apply (mirrors the RLS "insert for anon" policy). */
export async function submitApplication(input: ApplicationInput): Promise<ClanDatabase> {
  await wait(600);
  const db = readDatabase();
  const application: Application = {
    ...input,
    id: createId('ap'),
    status: 'pending',
    submittedAt: new Date().toISOString()
  };
  const updated = { ...db, applications: [application, ...db.applications] };
  writeDatabase(updated);
  return updated;
}

export function getSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) as AdminSession : null;
  } catch {
    return null;
  }
}

export async function signIn(email: string, password: string): Promise<AdminSession> {
  await wait(500);
  if (email.trim().toLowerCase() !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
    throw new Error('Invalid email or password.');
  }
  const session: AdminSession = { email: DEMO_CREDENTIALS.email, signedInAt: new Date().toISOString() };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function signOut(): Promise<void> {
  localStorage.removeItem(SESSION_KEY);
}