import { supabase } from './supabase';
import { resolveRankingSubcategory } from '../config/rankingRegistry';
import { normalizeRankingEntries } from '../utils/rankingEntries';
import { getErrorMessage } from '../utils/supabaseErrors';
import type { Ranking, RankingEntry } from '../types';

export interface RankingFetchResult {
  ranking: Ranking | null;
  entries: RankingEntry[];
  error: string | null;
}

export async function fetchRankingByQuery(
  race: string | null,
  rankingType: string,
  subcategory: string | null
): Promise<RankingFetchResult> {
  let query = supabase.from('rankings').select('*').eq('ranking_type', rankingType);

  if (race) {
    query = query.eq('race', race);
  } else {
    query = query.is('race', null);
  }

  if (subcategory) {
    query = query.eq('subcategory', resolveRankingSubcategory(subcategory));
  }

  const { data: rankingData, error: rankingError } = await query.maybeSingle();

  if (rankingError) {
    throw rankingError;
  }

  if (!rankingData) {
    console.warn('Ranking no encontrado:', subcategory);
    return {
      ranking: null,
      entries: [],
      error: null,
    };
  }

  const { data: entriesData, error: entriesError } = await supabase
    .from('ranking_entries')
    .select('*')
    .eq('ranking_id', rankingData.id)
    .order('position', { ascending: true });

  if (entriesError) {
    throw entriesError;
  }

  const entries = normalizeRankingEntries(
    rankingData.id,
    rankingData.max_positions ?? 0,
    entriesData ?? []
  );

  return {
    ranking: rankingData,
    entries,
    error: null,
  };
}

export async function fetchRankingVersions(rankingId: string) {
  const { data, error } = await supabase
    .from('ranking_versions')
    .select('*')
    .eq('ranking_id', rankingId)
    .order('version_number', { ascending: false })
    .limit(10);

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function safeFetchRankingByQuery(
  race: string | null,
  rankingType: string,
  subcategory: string | null
): Promise<RankingFetchResult> {
  try {
    return await fetchRankingByQuery(race, rankingType, subcategory);
  } catch (err) {
    return {
      ranking: null,
      entries: [],
      error: getErrorMessage(err, 'Error loading ranking'),
    };
  }
}
