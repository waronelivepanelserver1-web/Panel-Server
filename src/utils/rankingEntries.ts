import type { RankingEntry } from '../types';

function createPlaceholderEntry(rankingId: string, position: number): RankingEntry {
  return {
    id: `temp-${position}`,
    ranking_id: rankingId,
    position,
    player_name: '',
    comment: '',
    created_at: new Date().toISOString(),
  };
}

export function normalizeRankingEntries(
  rankingId: string,
  maxPositions: number,
  entriesData: RankingEntry[] | null | undefined
): RankingEntry[] {
  const safeMax = Math.max(0, maxPositions ?? 0);
  const byPosition = new Map((entriesData ?? []).map((entry) => [entry.position, entry]));
  const normalized: RankingEntry[] = [];

  for (let position = 1; position <= safeMax; position++) {
    normalized.push(byPosition.get(position) ?? createPlaceholderEntry(rankingId, position));
  }

  return normalized;
}

export function cloneRankingEntries(entries: RankingEntry[]): RankingEntry[] {
  return entries.map((entry) => ({ ...entry }));
}

export function prepareEntriesForInsert(
  rankingId: string,
  entries: RankingEntry[]
): Array<{
  ranking_id: string;
  position: number;
  player_name: string;
  comment: string;
}> {
  return entries
    .filter((entry) => entry.player_name.trim() !== '')
    .map((entry) => ({
      ranking_id: rankingId,
      position: entry.position,
      player_name: entry.player_name.trim(),
      comment: entry.comment?.trim() || '',
    }));
}
