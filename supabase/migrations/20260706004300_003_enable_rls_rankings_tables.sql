/*
  Preparatory security step: enable Row Level Security on ranking tables.

  Note: RLS without policies denies all access by default.
  Permissive placeholder policies (migration 002) remain in place so the
  frontend and Edge Functions keep working until restrictive policies are added.
*/

ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranking_versions ENABLE ROW LEVEL SECURITY;
