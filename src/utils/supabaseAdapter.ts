import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type {
  Achievement,
  Application,
  ClanDatabase,
  ClanSettings,
  CollectionItem,
  CollectionKey,
  GalleryImage,
  HistoryEvent,
  Member,
  Squad
} from '../types/clan';

// -----------------------------------------------------------------------------
// Row mappers (camelCase <-> snake_case)
// -----------------------------------------------------------------------------

export function memberFromRow(row: any): Member {
  return {
    id: row.id,
    ign: row.ign,
    realName: row.real_name || undefined,
    biography: row.biography || '',
    profileImage: row.profile_image || undefined,
    clanPosition: row.clan_position,
    squadId: row.squad_id || null,
    joinDate: row.join_date,
    playerStatus: row.player_status,
    favoriteWeapon: row.favorite_weapon || undefined,
    playstyle: row.playstyle || undefined,
    responsibilities: Array.isArray(row.responsibilities) ? row.responsibilities : [],
    socialLinks: row.social_links || {},
    stats: Array.isArray(row.stats) ? row.stats : [],
    featured: Boolean(row.featured)
  };
}

export function memberToRow(m: Member) {
  return {
    id: m.id,
    ign: m.ign,
    real_name: m.realName || null,
    biography: m.biography || '',
    profile_image: m.profileImage || null,
    clan_position: m.clanPosition,
    squad_id: m.squadId || null,
    join_date: m.joinDate,
    player_status: m.playerStatus,
    favorite_weapon: m.favoriteWeapon || null,
    playstyle: m.playstyle || null,
    responsibilities: m.responsibilities || [],
    social_links: m.socialLinks || {},
    stats: m.stats || [],
    featured: Boolean(m.featured)
  };
}

export function squadFromRow(row: any): Squad {
  return {
    id: row.id,
    name: row.name,
    description: row.description || '',
    leaderId: row.leader_id || null,
    imageUrl: row.image_url || undefined,
    status: row.status || 'active'
  };
}

export function squadToRow(s: Squad) {
  return {
    id: s.id,
    name: s.name,
    description: s.description || '',
    leader_id: s.leaderId || null,
    image_url: s.imageUrl || null,
    status: s.status
  };
}

export function achievementFromRow(row: any): Achievement {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    date: row.date,
    imageUrl: row.image_url || undefined,
    memberId: row.member_id || null,
    category: row.category
  };
}

export function achievementToRow(a: Achievement) {
  return {
    id: a.id,
    title: a.title,
    description: a.description,
    date: a.date,
    image_url: a.imageUrl || null,
    member_id: a.memberId || null,
    category: a.category
  };
}

export function historyFromRow(row: any): HistoryEvent {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    date: row.date,
    imageUrl: row.image_url || undefined,
    eventType: row.event_type
  };
}

export function historyToRow(h: HistoryEvent) {
  return {
    id: h.id,
    title: h.title,
    description: h.description,
    date: h.date,
    image_url: h.imageUrl || null,
    event_type: h.eventType
  };
}

export function galleryFromRow(row: any): GalleryImage {
  return {
    id: row.id,
    imageUrl: row.image_url,
    caption: row.caption,
    category: row.category,
    uploadDate: row.upload_date
  };
}

export function galleryToRow(g: GalleryImage) {
  return {
    id: g.id,
    image_url: g.imageUrl,
    caption: g.caption,
    category: g.category,
    upload_date: g.uploadDate
  };
}

export function applicationFromRow(row: any): Application {
  return {
    id: row.id,
    ign: row.ign,
    age: row.age !== null ? Number(row.age) : null,
    previousClan: row.previous_clan || undefined,
    experience: row.experience,
    reason: row.reason,
    contact: row.contact,
    status: row.status,
    submittedAt: row.submitted_at
  };
}

export function applicationToRow(app: Application) {
  return {
    id: app.id,
    ign: app.ign,
    age: app.age !== null && app.age !== undefined ? Number(app.age) : null,
    previous_clan: app.previousClan || null,
    experience: app.experience,
    reason: app.reason,
    contact: app.contact,
    status: app.status,
    submitted_at: app.submittedAt
  };
}

export function settingsFromRow(row: any, fallback: ClanSettings): ClanSettings {
  if (!row) return fallback;
  const rawGame = row.game || fallback.game;
  const game = rawGame === 'Rules of Survival' ? 'ROS REBORN V2' : rawGame;
  return {
    clanName: row.clan_name || fallback.clanName,
    clanTag: row.clan_tag || fallback.clanTag,
    game,
    slogan: row.slogan || fallback.slogan,
    tagline: row.tagline || fallback.tagline,
    description: (row.description || fallback.description).replace(/Rules of Survival/gi, 'ROS REBORN V2'),
    background: (row.background || fallback.background).replace(/Rules of Survival/gi, 'ROS REBORN V2'),
    foundingDate: row.founding_date || fallback.foundingDate,
    founders: Array.isArray(row.founders) ? row.founders : fallback.founders,
    mission: (row.mission || fallback.mission).replace(/Rules of Survival/gi, 'ROS REBORN V2'),
    vision: (row.vision || fallback.vision).replace(/Rules of Survival/gi, 'ROS REBORN V2'),
    socialLinks: row.social_links || fallback.socialLinks,
    recruitmentRequirements: Array.isArray(row.recruitment_requirements)
      ? row.recruitment_requirements.map((r: string) => (typeof r === 'string' ? r.replace(/Rules of Survival/gi, 'ROS REBORN V2') : r))
      : fallback.recruitmentRequirements,
    expectedBehavior: Array.isArray(row.expected_behavior) ? row.expected_behavior : fallback.expectedBehavior,
    clanRules: Array.isArray(row.clan_rules) ? row.clan_rules : fallback.clanRules,
    logoUrl: row.logo_url || fallback.logoUrl
  };
}

export function settingsToRow(s: ClanSettings) {
  return {
    clan_name: s.clanName,
    clan_tag: s.clanTag,
    game: s.game,
    slogan: s.slogan,
    tagline: s.tagline,
    description: s.description,
    background: s.background,
    founding_date: s.foundingDate,
    founders: s.founders,
    mission: s.mission,
    vision: s.vision,
    social_links: s.socialLinks,
    recruitment_requirements: s.recruitmentRequirements,
    expected_behavior: s.expectedBehavior,
    clan_rules: s.clanRules,
    logo_url: s.logoUrl || null,
    updated_at: new Date().toISOString()
  };
}

// -----------------------------------------------------------------------------
// Supabase Data Operations
// -----------------------------------------------------------------------------

export async function fetchFromSupabase(fallback: ClanDatabase): Promise<ClanDatabase> {
  if (!supabase) return fallback;

  const [
    settingsRes,
    membersRes,
    squadsRes,
    achievementsRes,
    historyRes,
    galleryRes,
    applicationsRes
  ] = await Promise.all([
    supabase.from('clan_settings').select('*').limit(1).maybeSingle(),
    supabase.from('members').select('*').order('join_date', { ascending: false }),
    supabase.from('squads').select('*').order('name'),
    supabase.from('achievements').select('*').order('date', { ascending: false }),
    supabase.from('clan_history').select('*').order('date', { ascending: true }),
    supabase.from('gallery').select('*').order('upload_date', { ascending: false }),
    supabase.from('applications').select('*').order('submitted_at', { ascending: false })
  ]);

  return {
    settings: settingsFromRow(settingsRes.data, fallback.settings),
    members: membersRes.data ? membersRes.data.map(memberFromRow) : fallback.members,
    squads: squadsRes.data ? squadsRes.data.map(squadFromRow) : fallback.squads,
    achievements: achievementsRes.data ? achievementsRes.data.map(achievementFromRow) : fallback.achievements,
    history: historyRes.data && historyRes.data.length > 0 ? historyRes.data.map(historyFromRow) : fallback.history,
    gallery: galleryRes.data ? galleryRes.data.map(galleryFromRow) : fallback.gallery,
    applications: applicationsRes.data ? applicationsRes.data.map(applicationFromRow) : fallback.applications
  };
}

export async function upsertToSupabase<K extends CollectionKey>(
  key: K,
  record: CollectionItem<K>
): Promise<void> {
  if (!supabase) return;

  const tableMap: Record<CollectionKey, string> = {
    members: 'members',
    squads: 'squads',
    achievements: 'achievements',
    history: 'clan_history',
    gallery: 'gallery',
    applications: 'applications'
  };

  let rowPayload: any;
  if (key === 'members') rowPayload = memberToRow(record as Member);
  else if (key === 'squads') rowPayload = squadToRow(record as Squad);
  else if (key === 'achievements') rowPayload = achievementToRow(record as Achievement);
  else if (key === 'history') rowPayload = historyToRow(record as HistoryEvent);
  else if (key === 'gallery') rowPayload = galleryToRow(record as GalleryImage);
  else if (key === 'applications') rowPayload = applicationToRow(record as Application);

  let { error } = await supabase.from(tableMap[key]).upsert(rowPayload, { onConflict: 'id' });
  if (error && error.message.includes("'image_url'")) {
    console.warn(`[Supabase] Column 'image_url' missing on '${tableMap[key]}'. Retrying without image_url. Please execute 'ALTER TABLE ${tableMap[key]} ADD COLUMN IF NOT EXISTS image_url TEXT;' in Supabase SQL Editor.`);
    const fallbackPayload = { ...rowPayload };
    delete fallbackPayload.image_url;
    const retry = await supabase.from(tableMap[key]).upsert(fallbackPayload, { onConflict: 'id' });
    error = retry.error;
  }
  if (error && error.message.includes("'event_type'")) {
    console.warn(`[Supabase] Column 'event_type' missing on '${tableMap[key]}'. Retrying without event_type. Please execute 'ALTER TABLE clan_history ADD COLUMN IF NOT EXISTS event_type TEXT DEFAULT ''milestone'';' in Supabase SQL Editor.`);
    const fallbackPayload = { ...rowPayload };
    delete fallbackPayload.event_type;
    const retry = await supabase.from(tableMap[key]).upsert(fallbackPayload, { onConflict: 'id' });
    error = retry.error;
  }
  if (error) throw new Error(error.message);
}

export async function deleteFromSupabase(key: CollectionKey, id: string): Promise<void> {
  if (!supabase) return;

  const tableMap: Record<CollectionKey, string> = {
    members: 'members',
    squads: 'squads',
    achievements: 'achievements',
    history: 'clan_history',
    gallery: 'gallery',
    applications: 'applications'
  };

  const { error } = await supabase.from(tableMap[key]).delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function updateSupabaseSettings(settings: ClanSettings): Promise<void> {
  if (!supabase) return;

  const row = settingsToRow(settings);
  const { data: existing } = await supabase.from('clan_settings').select('id').limit(1).maybeSingle();

  if (existing?.id) {
    const { error } = await supabase.from('clan_settings').update(row).eq('id', existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from('clan_settings').insert(row);
    if (error) throw new Error(error.message);
  }
}

export async function insertSupabaseApplication(app: Application): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase.from('applications').insert(applicationToRow(app));
  if (error) throw new Error(error.message);
}

