import { useEffect, useState, useCallback } from 'react';
import { safeFetchRankingByQuery } from '../lib/rankingQueries';
import {
  buildRankingKey,
  getCachedRanking,
  invalidateRankingCache,
  peekRankingCache,
} from '../lib/rankingCache';

export function useRanking(
  race: string | null,
  rankingType: string,
  subcategory: string | null
) {
  const key = buildRankingKey(race, rankingType, subcategory);
  const cached = peekRankingCache(key);

  const [ranking, setRanking] = useState(cached?.ranking ?? null);
  const [entries, setEntries] = useState(cached?.entries ?? []);
  const [error, setError] = useState<string | null>(cached?.error ?? null);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    let cancelled = false;

    if (!peekRankingCache(key)) {
      setLoading(true);
    }

    void getCachedRanking(key, () => safeFetchRankingByQuery(race, rankingType, subcategory))
      .then((result) => {
        if (cancelled) {
          return;
        }

        setRanking(result.ranking);
        setEntries(result.entries);
        setError(result.error);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [key, race, rankingType, subcategory]);

  const refetch = useCallback(async () => {
    invalidateRankingCache(key);
    setLoading(true);
    setError(null);

    const result = await getCachedRanking(key, () =>
      safeFetchRankingByQuery(race, rankingType, subcategory)
    );

    setRanking(result.ranking);
    setEntries(result.entries);
    setError(result.error);
    setLoading(false);
  }, [key, race, rankingType, subcategory]);

  return { ranking, entries, loading, error, refetch };
}
