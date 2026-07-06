export type Race = 'orcs' | 'elves' | 'humans' | 'undead' | 'pandarians' | 'interrazas';

export type RankingCategory = 'race' | 'league';

export type RankingType = 'ranks' | 'contests' | 'influencers' | 'league';

export interface Ranking {
  id: string;
  category: RankingCategory;
  race: Race | null;
  ranking_type: RankingType;
  subcategory: string;
  max_positions: number;
  updated_at: string;
}

export interface RankingEntry {
  id: string;
  ranking_id: string;
  position: number;
  player_name: string;
  comment: string;
  created_at: string;
}

export interface RankingVersion {
  id: string;
  ranking_id: string;
  version_number: number;
  entries_data: RankingEntry[];
  created_at: string;
  created_by: string;
}
