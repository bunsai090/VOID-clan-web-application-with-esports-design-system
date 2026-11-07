-- =============================================================================
-- VOID CLAN — SUPABASE POSTGRESQL SCHEMA (COMPLETE & VERIFIED COMPATIBLE)
-- Copy and paste this entire script into your Supabase SQL Editor and click "Run".
-- =============================================================================

-- Enable UUID extension (for default ID generation)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 0. CLEAN DROP EXISTING TABLES (Recreate cleanly with full column support)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS gallery CASCADE;
DROP TABLE IF EXISTS clan_history CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;
DROP TABLE IF EXISTS members CASCADE;
DROP TABLE IF EXISTS squads CASCADE;
DROP TABLE IF EXISTS clan_settings CASCADE;

-- -----------------------------------------------------------------------------
-- 1. CLAN SETTINGS (Global clan metadata, slogans, rules)
-- -----------------------------------------------------------------------------
CREATE TABLE clan_settings (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  clan_name TEXT NOT NULL DEFAULT 'VOID',
  clan_tag TEXT NOT NULL DEFAULT 'VOID',
  game TEXT NOT NULL DEFAULT 'ROS REBORN V2',
  slogan TEXT NOT NULL DEFAULT 'WE ARE VOID. BUILT TO SURVIVE.',
  tagline TEXT DEFAULT 'One clan. One identity. Countless battles.',
  description TEXT NOT NULL DEFAULT 'VOID is a ROS REBORN V2 clan built on discipline, loyalty and the drive to be the last squad standing.',
  background TEXT DEFAULT 'VOID was established as a disciplined competitive unit, forged through hundreds of drops and tournament battles.',
  founding_date TEXT DEFAULT '2024',
  founders JSONB DEFAULT '["Player_01", "Player_02", "Player_03"]'::jsonb,
  mission TEXT DEFAULT 'Build a disciplined, respectful clan where every member improves, competes and survives together.',
  vision TEXT DEFAULT 'Become one of the most respected and feared names in the competitive ROS REBORN V2 community.',
  social_links JSONB DEFAULT '{"discord": "https://discord.gg/CV2Z5maXg", "facebook": "https://facebook.com/"}'::jsonb,
  recruitment_requirements JSONB DEFAULT '["Active ROS REBORN V2 account", "Able to join voice chat during clan matches", "Play regularly — at least a few sessions per week", "Willing to follow squad leaders and clan rules"]'::jsonb,
  expected_behavior JSONB DEFAULT '["Respect every member, opponent and community", "Communicate clearly and stay calm under pressure", "Represent the [VOID] tag with pride — no cheating, no toxicity"]'::jsonb,
  clan_rules JSONB DEFAULT '["No cheating, hacking or exploiting — immediate removal.", "Respect leadership decisions; raise disagreements privately.", "Notify your squad leader if you will be inactive for 7+ days.", "Wear the [VOID] tag during official clan matches.", "Keep internal clan matters inside the clan."]'::jsonb,
  logo_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 2. SQUADS (Tactical teams / formations)
-- -----------------------------------------------------------------------------
CREATE TABLE squads (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  leader_id TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'recruiting', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 3. MEMBERS (Competitive player roster)
-- -----------------------------------------------------------------------------
CREATE TABLE members (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  ign TEXT NOT NULL UNIQUE,
  real_name TEXT,
  biography TEXT DEFAULT '',
  profile_image TEXT,
  clan_position TEXT NOT NULL DEFAULT 'member' CHECK (clan_position IN ('leader', 'co_leader', 'officer', 'moderator', 'member')),
  squad_id TEXT,
  join_date DATE NOT NULL DEFAULT CURRENT_DATE,
  player_status TEXT NOT NULL DEFAULT 'active' CHECK (player_status IN ('active', 'inactive')),
  favorite_weapon TEXT,
  playstyle TEXT,
  responsibilities JSONB DEFAULT '[]'::jsonb,
  social_links JSONB DEFAULT '{}'::jsonb,
  stats JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 4. ACHIEVEMENTS (Clan milestones, awards, MVP recognitions)
-- -----------------------------------------------------------------------------
CREATE TABLE achievements (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'victory' CHECK (category IN ('victory', 'tournament', 'championship', 'mvp', 'individual', 'recognition')),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  member_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 5. CLAN HISTORY (Timeline events and chronicles)
-- -----------------------------------------------------------------------------
CREATE TABLE clan_history (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  event_type TEXT NOT NULL DEFAULT 'milestone' CHECK (event_type IN ('founding', 'battle', 'milestone', 'growth')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 6. GALLERY (Combat media, screenshots, highlights)
-- -----------------------------------------------------------------------------
CREATE TABLE gallery (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'gameplay' CHECK (category IN ('gameplay', 'group', 'tournament', 'matches', 'highlights')),
  upload_date TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 7. APPLICATIONS (Recruitment submissions)
-- -----------------------------------------------------------------------------
CREATE TABLE applications (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  ign TEXT NOT NULL,
  age INTEGER,
  previous_clan TEXT,
  experience TEXT NOT NULL,
  reason TEXT NOT NULL,
  contact TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'rejected')),
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================
ALTER TABLE clan_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE squads ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE clan_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Allow public read & management (so the admin portal can directly sync)
CREATE POLICY "Public read clan_settings" ON clan_settings FOR SELECT USING (true);
CREATE POLICY "Public write clan_settings" ON clan_settings FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read squads" ON squads FOR SELECT USING (true);
CREATE POLICY "Public write squads" ON squads FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read members" ON members FOR SELECT USING (true);
CREATE POLICY "Public write members" ON members FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read achievements" ON achievements FOR SELECT USING (true);
CREATE POLICY "Public write achievements" ON achievements FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read history" ON clan_history FOR SELECT USING (true);
CREATE POLICY "Public write history" ON clan_history FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public write gallery" ON gallery FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public read applications" ON applications FOR SELECT USING (true);
CREATE POLICY "Public write applications" ON applications FOR ALL USING (true) WITH CHECK (true);

-- =============================================================================
-- INITIAL SEED DATA
-- =============================================================================
INSERT INTO clan_settings (clan_name, clan_tag, game, slogan, tagline, social_links)
VALUES (
  'VOID',
  'VOID',
  'ROS REBORN V2',
  'WE ARE VOID. BUILT TO SURVIVE.',
  'One clan. One identity. Countless battles.',
  '{"discord": "https://discord.gg/CV2Z5maXg", "facebook": "https://facebook.com/"}'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------------------------------------
-- INITIAL CLAN HISTORY SEED (Lore & Competitive Milestones)
-- -----------------------------------------------------------------------------
INSERT INTO clan_history (id, title, description, date, event_type, image_url)
VALUES
  (
    'h01',
    'The Genesis of VOID Clan',
    'Forged out of the chaos of Fearless Fiord drops, VOID was founded by veteran survivors with one clear vision: build a disciplined, ruthless competitive unit bound by loyalty and tactical execution.',
    '2024-01-01',
    'founding',
    '/09fedc39-9c61-40f8-8eb9-57033151eda3.jpg'
  ),
  (
    'h02',
    'The First 10 Survivors: Founding Vanguard',
    'The initial 10-player vanguard was officially established after rigorous tryouts. Rules of communication, callout discipline, and combat roles were set into VOID’s permanent competitive code.',
    '2024-01-20',
    'founding',
    NULL
  ),
  (
    'h03',
    'Formation of Tactical Squads Alpha & Bravo',
    'Due to rising scrim schedules, clan leadership split the roster into specialized fireteams: Squad Alpha for frontline assault and Squad Bravo for tactical flank rotations.',
    '2024-03-15',
    'growth',
    NULL
  ),
  (
    'h04',
    'The Gas Station Defense — 4v16 Scrim Victory',
    'A legendary final circle showdown. Trapped inside the shrinking radiation zone at Ghas gas station, Squad Alpha held the chokepoint against three converging squads to secure the Chicken Dinner.',
    '2024-06-22',
    'battle',
    '/57676a97-e508-4b5b-b89a-07c38a9ecf82.jpg'
  ),
  (
    'h05',
    'Roster Expansion: 30 Competitive Operators',
    'Following a surge of enlistment applications across the ROS REBORN V2 community, VOID expanded its active ranks, welcoming top fraggers and disciplined scout players.',
    '2024-10-10',
    'growth',
    NULL
  ),
  (
    'h06',
    'Champions of the Fearless Fiord Invitational',
    'VOID secured its first major community tournament championship with back-to-back first-place finishes in rounds 4 and 5, setting the tournament record with 34 collective eliminations.',
    '2025-02-18',
    'battle',
    '/627e8020-f4ca-4a0b-8d59-adfb915e8df7.jpg'
  ),
  (
    'h07',
    'Official Esports Command Platform Launch',
    'Transitioned into a recognized gaming organization with an official digital headquarters, real-time player directory, and centralized Supabase cloud management console.',
    '2025-06-05',
    'milestone',
    NULL
  )
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  date = EXCLUDED.date,
  event_type = EXCLUDED.event_type,
  image_url = EXCLUDED.image_url;
