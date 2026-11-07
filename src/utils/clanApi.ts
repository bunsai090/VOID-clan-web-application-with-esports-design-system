/**
 * VOID data layer.
 *
 * Every page reads and writes clan data ONLY through these functions.
 * When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are present, it directly
 * queries your Supabase database. Otherwise, it seamlessly falls back to
 * local storage for offline development and testing.
 */
import { sampleAchievements } from '../data/achievements';
import { sampleApplications } from '../data/applications';
import { sampleGallery } from '../data/gallery';
import { sampleHistory } from '../data/history';
import { sampleMembers } from '../data/members';
import { sampleSettings } from '../data/settings';
import { sampleSquads } from '../data/squads';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  Application,
  ClanDatabase,
  ClanSettings,
  CollectionItem,
  CollectionKey
} from '../types/clan';
import { createId } from './format';
import * as sb from './supabaseAdapter';

const DB_KEY = 'void-clan-db-v1';
const SESSION_KEY = 'void-admin-session';
const LATENCY_MS = 250;

export const DEMO_CREDENTIALS = {
  email: (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim().toLowerCase() || 'admin@void.gg',
  password: (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined)?.trim() || 'void-admin'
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
    const settings = { ...sampleSettings, ...parsed.settings };
    if (settings.game === 'Rules of Survival' || !settings.game) {
      settings.game = 'ROS REBORN V2';
    }
    if (settings.description) {
      settings.description = settings.description.replace(/Rules of Survival/gi, 'ROS REBORN V2');
    }
    if (settings.mission) {
      settings.mission = settings.mission.replace(/Rules of Survival/gi, 'ROS REBORN V2');
    }
    if (settings.vision) {
      settings.vision = settings.vision.replace(/Rules of Survival/gi, 'ROS REBORN V2');
    }
    if (Array.isArray(settings.recruitmentRequirements)) {
      settings.recruitmentRequirements = settings.recruitmentRequirements.map((r) =>
        typeof r === 'string' ? r.replace(/Rules of Survival/gi, 'ROS REBORN V2') : r
      );
    }
    return { ...seedDatabase(), ...parsed, settings };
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
  if (isSupabaseConfigured) {
    try {
      const fallback = readDatabase();
      const live = await sb.fetchFromSupabase(fallback);
      console.info('⚡ [VOID] Connected to Supabase Cloud Database! Synced successfully.');
      writeDatabase(live);
      return live;
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local database:', err);
      return readDatabase();
    }
  }

  await wait();
  return readDatabase();
}

export async function upsertRecord<K extends CollectionKey>(
  key: K,
  record: CollectionItem<K>
): Promise<ClanDatabase> {
  if (isSupabaseConfigured) {
    try {
      await sb.upsertToSupabase(key, record);
      return fetchDatabase();
    } catch (err) {
      console.error('Supabase upsert failed:', err);
      throw err;
    }
  }

  await wait(200);
  const db = readDatabase();
  const list = db[key] as CollectionItem<K>[];
  const exists = list.some((item) => item.id === record.id);
  const next = exists
    ? list.map((item) => (item.id === record.id ? record : item))
    : [record, ...list];
  const updated = { ...db, [key]: next } as ClanDatabase;
  writeDatabase(updated);
  return updated;
}

export async function deleteRecord(key: CollectionKey, id: string): Promise<ClanDatabase> {
  if (isSupabaseConfigured) {
    try {
      await sb.deleteFromSupabase(key, id);
      return fetchDatabase();
    } catch (err) {
      console.error('Supabase delete failed:', err);
      throw err;
    }
  }

  await wait(200);
  const db = readDatabase();
  let updated = {
    ...db,
    [key]: (db[key] as { id: string }[]).filter((item) => item.id !== id)
  } as ClanDatabase;

  // Mirror ON DELETE SET NULL foreign keys
  if (key === 'members') {
    updated = {
      ...updated,
      squads: updated.squads.map((s) => (s.leaderId === id ? { ...s, leaderId: null } : s)),
      achievements: updated.achievements.map((a) => (a.memberId === id ? { ...a, memberId: null } : a))
    };
  }
  if (key === 'squads') {
    updated = {
      ...updated,
      members: updated.members.map((m) => (m.squadId === id ? { ...m, squadId: null } : m))
    };
  }
  writeDatabase(updated);
  return updated;
}

export async function updateSettings(settings: ClanSettings): Promise<ClanDatabase> {
  if (isSupabaseConfigured) {
    try {
      await sb.updateSupabaseSettings(settings);
      return fetchDatabase();
    } catch (err) {
      console.error('Supabase settings update failed:', err);
      throw err;
    }
  }

  await wait(200);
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

/** Public insert — prospective candidates submitting applications */
export async function submitApplication(input: ApplicationInput): Promise<ClanDatabase> {
  const application: Application = {
    ...input,
    id: createId('ap'),
    status: 'pending',
    submittedAt: new Date().toISOString()
  };

  if (isSupabaseConfigured) {
    try {
      await sb.insertSupabaseApplication(application);
      return fetchDatabase();
    } catch (err) {
      console.error('Supabase application submission failed:', err);
      throw err;
    }
  }

  await wait(500);
  const db = readDatabase();
  const updated = { ...db, applications: [application, ...db.applications] };
  writeDatabase(updated);
  return updated;
}

export function getSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AdminSession) : null;
  } catch {
    return null;
  }
}

export async function signIn(email: string, password: string): Promise<AdminSession> {
  // If Supabase Auth is active, authenticate with Supabase Auth
  if (isSupabaseConfigured && supabase) {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password
    });
    if (error) {
      // Allow demo account fallback if testing
      if (email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
        const session: AdminSession = { email: DEMO_CREDENTIALS.email, signedInAt: new Date().toISOString() };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session;
      }
      throw new Error(error.message);
    }
    const session: AdminSession = {
      email: authData.user.email || email,
      signedInAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  await wait(300);
  if (email.trim().toLowerCase() !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
    throw new Error('Invalid email or password.');
  }
  const session: AdminSession = { email: DEMO_CREDENTIALS.email, signedInAt: new Date().toISOString() };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut().catch(() => undefined);
  }
  localStorage.removeItem(SESSION_KEY);
}
