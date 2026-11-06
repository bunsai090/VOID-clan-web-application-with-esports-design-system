export type ClanPosition = 'leader' | 'co_leader' | 'officer' | 'moderator' | 'member';
export type PlayerStatus = 'active' | 'inactive';

export interface SocialLinks {
  discord?: string;
  facebook?: string;
  youtube?: string;
  tiktok?: string;
}

export interface PlayerStat {
  label: string;
  value: string;
}

export interface Member {
  id: string;
  ign: string;
  realName?: string;
  biography: string;
  profileImage?: string;
  clanPosition: ClanPosition;
  squadId: string | null;
  joinDate: string;
  playerStatus: PlayerStatus;
  favoriteWeapon?: string;
  playstyle?: string;
  responsibilities: string[];
  socialLinks: SocialLinks;
  stats: PlayerStat[];
  featured: boolean;
}

export type SquadStatus = 'active' | 'recruiting' | 'inactive';

export interface Squad {
  id: string;
  name: string;
  description: string;
  leaderId: string | null;
  imageUrl?: string;
  status: SquadStatus;
}

export type AchievementCategory =
'victory' |
'tournament' |
'championship' |
'mvp' |
'individual' |
'recognition';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl?: string;
  memberId: string | null;
  category: AchievementCategory;
}

export type HistoryEventType = 'founding' | 'battle' | 'milestone' | 'growth';

export interface HistoryEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  imageUrl?: string;
  eventType: HistoryEventType;
}

export type GalleryCategory = 'gameplay' | 'group' | 'tournament' | 'matches' | 'highlights';

export interface GalleryImage {
  id: string;
  imageUrl: string;
  caption: string;
  category: GalleryCategory;
  uploadDate: string;
}

export type ApplicationStatus = 'pending' | 'reviewing' | 'approved' | 'rejected';

export interface Application {
  id: string;
  ign: string;
  age: number | null;
  previousClan?: string;
  experience: string;
  reason: string;
  contact: string;
  status: ApplicationStatus;
  submittedAt: string;
}

export interface ClanSettings {
  clanName: string;
  clanTag: string;
  game: string;
  slogan: string;
  tagline: string;
  description: string;
  background: string;
  foundingDate: string;
  founders: string[];
  mission: string;
  vision: string;
  logoUrl?: string;
  socialLinks: {discord: string;facebook: string;};
  recruitmentRequirements: string[];
  expectedBehavior: string[];
  clanRules: string[];
}

export interface ClanDatabase {
  members: Member[];
  squads: Squad[];
  achievements: Achievement[];
  history: HistoryEvent[];
  gallery: GalleryImage[];
  applications: Application[];
  settings: ClanSettings;
}

export type CollectionKey = Exclude<keyof ClanDatabase, 'settings'>;
export type CollectionItem<K extends CollectionKey> = ClanDatabase[K][number];