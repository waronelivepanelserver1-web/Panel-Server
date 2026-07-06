/*
# Warcraft Server Rankings Schema

1. New Tables
- `rankings` - Stores ranking categories (races, interraces, leagues)
  - id (uuid, primary key)
  - category (text) - 'race' or 'league'
  - race (text, nullable) - 'orcs', 'elves', 'humans', 'undead', 'pandarians', 'interrazas', null for leagues
  - ranking_type (text) - 'ranks', 'contests', 'influencers', 'league'
  - subcategory (text, nullable) - 'bronze', 'silver', 'gold', 'diamond', 'adamantium', 'halloween', 'navidad', 'primavera', 'popular', 'sexy', 'likes', 'visits', 'best', or league name
  - max_positions (integer) - maximum entries allowed
  - updated_at (timestamp)
  
- `ranking_entries` - Individual ranking entries
  - id (uuid, primary key)
  - ranking_id (uuid, foreign key to rankings)
  - position (integer) - rank position (1-based)
  - player_name (text) - player or team name
  - comment (text, nullable) - optional comment
  - created_at (timestamp)
  
- `ranking_versions` - Version history for rollback
  - id (uuid, primary key)
  - ranking_id (uuid, foreign key to rankings)
  - version_number (integer)
  - entries_data (jsonb) - snapshot of all entries at this version
  - created_at (timestamp)
  - created_by (text) - 'admin' for now
  
- `admin_config` - Admin password configuration
  - id (uuid, primary key)
  - password_hash (text) - simple password storage
  - updated_at (timestamp)

2. Security
- Enable RLS on all tables
- Allow anon + authenticated full access (single-tenant, shared data)

3. Initial Data
- Pre-populate all ranking categories
- Set default admin password
*/

-- Rankings table
CREATE TABLE IF NOT EXISTS rankings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('race', 'league')),
  race text CHECK (race IN ('orcs', 'elves', 'humans', 'undead', 'pandarians', 'interrazas') OR race IS NULL),
  ranking_type text NOT NULL,
  subcategory text,
  max_positions integer NOT NULL DEFAULT 10,
  updated_at timestamptz DEFAULT now()
);

-- Ranking entries table
CREATE TABLE IF NOT EXISTS ranking_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ranking_id uuid NOT NULL REFERENCES rankings(id) ON DELETE CASCADE,
  position integer NOT NULL CHECK (position > 0),
  player_name text NOT NULL DEFAULT '',
  comment text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  UNIQUE(ranking_id, position)
);

-- Version history table
CREATE TABLE IF NOT EXISTS ranking_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ranking_id uuid NOT NULL REFERENCES rankings(id) ON DELETE CASCADE,
  version_number integer NOT NULL,
  entries_data jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  created_by text DEFAULT 'admin'
);

-- Admin config table
CREATE TABLE IF NOT EXISTS admin_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  password_hash text NOT NULL DEFAULT 'warcraft2024',
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_config ENABLE ROW LEVEL SECURITY;

-- Rankings policies
DROP POLICY IF EXISTS "anon_crud_rankings" ON rankings;
CREATE POLICY "anon_crud_rankings" ON rankings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "anon_insert_rankings" ON rankings FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "anon_update_rankings" ON rankings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_rankings" ON rankings FOR DELETE TO anon, authenticated USING (true);

-- Ranking entries policies
DROP POLICY IF EXISTS "anon_crud_entries" ON ranking_entries;
CREATE POLICY "anon_crud_entries" ON ranking_entries FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "anon_insert_entries" ON ranking_entries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "anon_update_entries" ON ranking_entries FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_entries" ON ranking_entries FOR DELETE TO anon, authenticated USING (true);

-- Version history policies
DROP POLICY IF EXISTS "anon_crud_versions" ON ranking_versions;
CREATE POLICY "anon_crud_versions" ON ranking_versions FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "anon_insert_versions" ON ranking_versions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "anon_update_versions" ON ranking_versions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "anon_delete_versions" ON ranking_versions FOR DELETE TO anon, authenticated USING (true);

-- Admin config policies
DROP POLICY IF EXISTS "anon_crud_admin" ON admin_config;
CREATE POLICY "anon_crud_admin" ON admin_config FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "anon_update_admin" ON admin_config FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- Insert default admin password
INSERT INTO admin_config (password_hash) VALUES ('warcraft2024') ON CONFLICT DO NOTHING;

-- Insert race rankings (ranks - 5 tiers per race, 30 positions each)
INSERT INTO rankings (category, race, ranking_type, subcategory, max_positions) VALUES
-- Race Ranks
('race', 'orcs', 'ranks', 'bronze', 30),
('race', 'orcs', 'ranks', 'silver', 30),
('race', 'orcs', 'ranks', 'gold', 30),
('race', 'orcs', 'ranks', 'diamond', 30),
('race', 'orcs', 'ranks', 'adamantium', 30),
('race', 'elves', 'ranks', 'bronze', 30),
('race', 'elves', 'ranks', 'silver', 30),
('race', 'elves', 'ranks', 'gold', 30),
('race', 'elves', 'ranks', 'diamond', 30),
('race', 'elves', 'ranks', 'adamantium', 30),
('race', 'humans', 'ranks', 'bronze', 30),
('race', 'humans', 'ranks', 'silver', 30),
('race', 'humans', 'ranks', 'gold', 30),
('race', 'humans', 'ranks', 'diamond', 30),
('race', 'humans', 'ranks', 'adamantium', 30),
('race', 'undead', 'ranks', 'bronze', 30),
('race', 'undead', 'ranks', 'silver', 30),
('race', 'undead', 'ranks', 'gold', 30),
('race', 'undead', 'ranks', 'diamond', 30),
('race', 'undead', 'ranks', 'adamantium', 30),
('race', 'pandarians', 'ranks', 'bronze', 30),
('race', 'pandarians', 'ranks', 'silver', 30),
('race', 'pandarians', 'ranks', 'gold', 30),
('race', 'pandarians', 'ranks', 'diamond', 30),
('race', 'pandarians', 'ranks', 'adamantium', 30),
('race', 'interrazas', 'ranks', 'bronze', 30),
('race', 'interrazas', 'ranks', 'silver', 30),
('race', 'interrazas', 'ranks', 'gold', 30),
('race', 'interrazas', 'ranks', 'diamond', 30),
('race', 'interrazas', 'ranks', 'adamantium', 30)
ON CONFLICT DO NOTHING;

-- Contests (Más Linda, Más Popular, Más Sexy)
INSERT INTO rankings (category, race, ranking_type, subcategory, max_positions) VALUES
-- Más Linda
('race', 'orcs', 'contests', 'linda_halloween', 10),
('race', 'orcs', 'contests', 'linda_navidad', 10),
('race', 'orcs', 'contests', 'linda_primavera', 10),
('race', 'elves', 'contests', 'linda_halloween', 10),
('race', 'elves', 'contests', 'linda_navidad', 10),
('race', 'elves', 'contests', 'linda_primavera', 10),
('race', 'humans', 'contests', 'linda_halloween', 10),
('race', 'humans', 'contests', 'linda_navidad', 10),
('race', 'humans', 'contests', 'linda_primavera', 10),
('race', 'undead', 'contests', 'linda_halloween', 10),
('race', 'undead', 'contests', 'linda_navidad', 10),
('race', 'undead', 'contests', 'linda_primavera', 10),
('race', 'pandarians', 'contests', 'linda_halloween', 10),
('race', 'pandarians', 'contests', 'linda_navidad', 10),
('race', 'pandarians', 'contests', 'linda_primavera', 10),
('race', 'interrazas', 'contests', 'linda_halloween', 10),
('race', 'interrazas', 'contests', 'linda_navidad', 10),
('race', 'interrazas', 'contests', 'linda_primavera', 10),
-- Más Popular
('race', 'orcs', 'contests', 'popular', 10),
('race', 'elves', 'contests', 'popular', 10),
('race', 'humans', 'contests', 'popular', 10),
('race', 'undead', 'contests', 'popular', 10),
('race', 'pandarians', 'contests', 'popular', 10),
('race', 'interrazas', 'contests', 'popular', 10),
-- Más Sexy
('race', 'orcs', 'contests', 'sexy', 10),
('race', 'elves', 'contests', 'sexy', 10),
('race', 'humans', 'contests', 'sexy', 10),
('race', 'undead', 'contests', 'sexy', 10),
('race', 'pandarians', 'contests', 'sexy', 10),
('race', 'interrazas', 'contests', 'sexy', 10)
ON CONFLICT DO NOTHING;

-- Influencers
INSERT INTO rankings (category, race, ranking_type, subcategory, max_positions) VALUES
('race', 'orcs', 'influencers', 'likes', 10),
('race', 'orcs', 'influencers', 'visits', 10),
('race', 'orcs', 'influencers', 'best', 10),
('race', 'elves', 'influencers', 'likes', 10),
('race', 'elves', 'influencers', 'visits', 10),
('race', 'elves', 'influencers', 'best', 10),
('race', 'humans', 'influencers', 'likes', 10),
('race', 'humans', 'influencers', 'visits', 10),
('race', 'humans', 'influencers', 'best', 10),
('race', 'undead', 'influencers', 'likes', 10),
('race', 'undead', 'influencers', 'visits', 10),
('race', 'undead', 'influencers', 'best', 10),
('race', 'pandarians', 'influencers', 'likes', 10),
('race', 'pandarians', 'influencers', 'visits', 10),
('race', 'pandarians', 'influencers', 'best', 10),
('race', 'interrazas', 'influencers', 'likes', 10),
('race', 'interrazas', 'influencers', 'visits', 10),
('race', 'interrazas', 'influencers', 'best', 10)
ON CONFLICT DO NOTHING;

-- Leagues
INSERT INTO rankings (category, race, ranking_type, subcategory, max_positions) VALUES
('league', NULL, 'league', 'individual', 12),
('league', NULL, 'league', 'clanes', 12),
('league', NULL, 'league', 'duo', 12),
('league', NULL, 'league', 'trio', 12)
ON CONFLICT DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_rankings_race_type ON rankings(race, ranking_type, subcategory);
CREATE INDEX IF NOT EXISTS idx_entries_ranking ON ranking_entries(ranking_id, position);
CREATE INDEX IF NOT EXISTS idx_versions_ranking ON ranking_versions(ranking_id, version_number DESC);