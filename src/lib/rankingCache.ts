import type { Ranking, RankingEntry } from '../types';

export interface RankingCacheData {
  ranking: Ranking | null;
  entries: RankingEntry[];
  error: string | null;
}

type StoredEntry = RankingCacheData & { timestamp: number };

const rankingCache = new Map<string, StoredEntry>();

const CACHE_TTL = 1000 * 60 * 5;

export function buildRankingKey(
  race: string | null,
  rankingType: string,
  subcategory: string | null
): string {
  return `${race ?? 'null'}-${rankingType}-${subcategory ?? 'null'}`;
}

function getValidEntry(key: string): StoredEntry | undefined {
  const cached = rankingCache.get(key);

  if (!cached) {
    return undefined;
  }

  if (Date.now() - cached.timestamp >= CACHE_TTL) {
    rankingCache.delete(key);
    return undefined;
  }

  return cached;
}

export function getCachedRanking(
  key: string,
  fetchFn: () => Promise<RankingCacheData>
): Promise<RankingCacheData> {
  const cached = getValidEntry(key);

  if (cached) {
    return Promise.resolve({
      ranking: cached.ranking,
      entries: cached.entries,
      error: cached.error,
    });
  }

  return fetchFn().then((data) => {
    rankingCache.set(key, {
      ...data,
      timestamp: Date.now(),
    });

    return data;
  });
}

export function invalidateRankingCache(key: string): void {
  rankingCache.delete(key);
}

export function clearAllRankingCache(): void {
  rankingCache.clear();
}

export function peekRankingCache(key: string): RankingCacheData | undefined {
  const cached = getValidEntry(key);

  if (!cached) {
    return undefined;
  }

  return {
    ranking: cached.ranking,
    entries: cached.entries,
    error: cached.error,
  };
}
