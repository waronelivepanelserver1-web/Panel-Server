/*
  Incremental schema alignment for Warcraft Rankings frontend.

  Goals:
  - Match fetchRankingByQuery(), rankingPersistence(), and TypeScript types
  - Safe on partially-created databases (ADD COLUMN IF NOT EXISTS)
  - Never drop existing tables or data
*/

-- ---------------------------------------------------------------------------
-- rankings
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rankings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);

ALTER TABLE rankings ADD COLUMN IF NOT EXISTS category text;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS race text;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS ranking_type text;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS subcategory text;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS max_positions integer;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();

-- Optional legacy columns (harmless if present from earlier drafts)
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS score integer DEFAULT 0;
ALTER TABLE rankings ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'rankings'
      AND column_name = 'name'
  ) THEN
    ALTER TABLE rankings ALTER COLUMN name DROP NOT NULL;
  END IF;
END $$;

UPDATE rankings
SET max_positions = 10
WHERE max_positions IS NULL;

UPDATE rankings
SET updated_at = COALESCE(updated_at, created_at, now())
WHERE updated_at IS NULL;

-- ---------------------------------------------------------------------------
-- ranking_entries
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ranking_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);

ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS ranking_id uuid;
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS position integer;
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS player_name text DEFAULT '';
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS comment text DEFAULT '';
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

-- Optional legacy columns from alternate drafts
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE ranking_entries ADD COLUMN IF NOT EXISTS score integer DEFAULT 0;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'ranking_entries'
      AND column_name = 'name'
  ) THEN
    ALTER TABLE ranking_entries ALTER COLUMN name DROP NOT NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'ranking_entries'
      AND column_name = 'name'
  ) AND EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'ranking_entries'
      AND column_name = 'player_name'
  ) THEN
    UPDATE ranking_entries
    SET player_name = name
    WHERE COALESCE(player_name, '') = ''
      AND COALESCE(name, '') <> '';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'ranking_entries_ranking_id_fkey'
  ) THEN
    ALTER TABLE ranking_entries
      ADD CONSTRAINT ranking_entries_ranking_id_fkey
      FOREIGN KEY (ranking_id) REFERENCES rankings(id) ON DELETE CASCADE;
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS idx_ranking_entries_ranking_position
  ON ranking_entries (ranking_id, position);

-- ---------------------------------------------------------------------------
-- ranking_versions
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ranking_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);

ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS ranking_id uuid;
ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS version_number integer;
ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS entries_data jsonb DEFAULT '[]'::jsonb;
ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();
ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS created_by text DEFAULT 'admin';

-- Optional legacy column from alternate drafts
ALTER TABLE ranking_versions ADD COLUMN IF NOT EXISTS data jsonb;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'ranking_versions'
      AND column_name = 'data'
  ) THEN
    UPDATE ranking_versions
    SET entries_data = data
    WHERE (entries_data IS NULL OR entries_data = '[]'::jsonb)
      AND data IS NOT NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'ranking_versions_ranking_id_fkey'
  ) THEN
    ALTER TABLE ranking_versions
      ADD CONSTRAINT ranking_versions_ranking_id_fkey
      FOREIGN KEY (ranking_id) REFERENCES rankings(id) ON DELETE CASCADE;
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- admin_config (ConfigPanel)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  password_hash text NOT NULL DEFAULT 'warcraft2024',
  updated_at timestamptz DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- RLS + policies
-- ---------------------------------------------------------------------------
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_crud_rankings" ON rankings;
CREATE POLICY "anon_crud_rankings" ON rankings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_rankings" ON rankings;
CREATE POLICY "anon_insert_rankings" ON rankings FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_rankings" ON rankings;
CREATE POLICY "anon_update_rankings" ON rankings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_rankings" ON rankings;
CREATE POLICY "anon_delete_rankings" ON rankings FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_crud_entries" ON ranking_entries;
CREATE POLICY "anon_crud_entries" ON ranking_entries FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_entries" ON ranking_entries;
CREATE POLICY "anon_insert_entries" ON ranking_entries FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_entries" ON ranking_entries;
CREATE POLICY "anon_update_entries" ON ranking_entries FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_entries" ON ranking_entries;
CREATE POLICY "anon_delete_entries" ON ranking_entries FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_crud_versions" ON ranking_versions;
CREATE POLICY "anon_crud_versions" ON ranking_versions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_versions" ON ranking_versions;
CREATE POLICY "anon_insert_versions" ON ranking_versions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_versions" ON ranking_versions;
CREATE POLICY "anon_update_versions" ON ranking_versions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_versions" ON ranking_versions;
CREATE POLICY "anon_delete_versions" ON ranking_versions FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_crud_admin" ON admin_config;
CREATE POLICY "anon_crud_admin" ON admin_config FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_update_admin" ON admin_config;
CREATE POLICY "anon_update_admin" ON admin_config FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_rankings_race_type ON rankings (race, ranking_type, subcategory);
CREATE INDEX IF NOT EXISTS idx_entries_ranking ON ranking_entries (ranking_id, position);
CREATE INDEX IF NOT EXISTS idx_versions_ranking ON ranking_versions (ranking_id, version_number DESC);

-- ---------------------------------------------------------------------------
-- Seed helper: idempotent ranking row insert
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.ensure_ranking(
  p_category text,
  p_race text,
  p_ranking_type text,
  p_subcategory text,
  p_max_positions integer
) RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM rankings r
    WHERE r.ranking_type = p_ranking_type
      AND r.subcategory IS NOT DISTINCT FROM p_subcategory
      AND r.race IS NOT DISTINCT FROM p_race
  ) THEN
    INSERT INTO rankings (category, race, ranking_type, subcategory, max_positions, name, score)
    VALUES (
      p_category,
      p_race,
      p_ranking_type,
      p_subcategory,
      p_max_positions,
      COALESCE(p_race, 'league') || ':' || p_ranking_type || ':' || p_subcategory,
      0
    );
  END IF;
END;
$$;

-- Default admin password row
INSERT INTO admin_config (password_hash)
SELECT 'warcraft2024'
WHERE NOT EXISTS (SELECT 1 FROM admin_config);

-- Race ranks (6 races × 5 tiers)
SELECT public.ensure_ranking('race', race, 'ranks', tier, 30)
FROM (
  VALUES
    ('orcs'), ('elves'), ('humans'), ('undead'), ('pandarians'), ('interrazas')
) AS races(race)
CROSS JOIN (
  VALUES ('bronze'), ('silver'), ('gold'), ('diamond'), ('adamantium')
) AS tiers(tier);

-- Contests
SELECT public.ensure_ranking('race', race, 'contests', subcategory, 10)
FROM (
  VALUES
    ('orcs'), ('elves'), ('humans'), ('undead'), ('pandarians'), ('interrazas')
) AS races(race)
CROSS JOIN (
  VALUES
    ('linda_halloween'),
    ('linda_navidad'),
    ('linda_primavera'),
    ('mas_linda'),
    ('popular'),
    ('sexy')
) AS contests(subcategory);

-- Influencers (DB subcategories: likes, visits, best)
SELECT public.ensure_ranking('race', race, 'influencers', subcategory, 10)
FROM (
  VALUES
    ('orcs'), ('elves'), ('humans'), ('undead'), ('pandarians'), ('interrazas')
) AS races(race)
CROSS JOIN (
  VALUES ('likes'), ('visits'), ('best')
) AS influencers(subcategory);

-- Leagues
SELECT public.ensure_ranking('league', NULL, 'league', league, 12)
FROM (
  VALUES ('individual'), ('clanes'), ('duo'), ('trio')
) AS leagues(league);

DROP FUNCTION public.ensure_ranking(text, text, text, text, integer);
