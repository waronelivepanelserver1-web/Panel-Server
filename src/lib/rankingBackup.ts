import { supabase } from './supabase';
import { clearAllRankingCache } from './rankingCache';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const BACKUP_HEADERS = [
  'category',
  'race',
  'ranking_type',
  'subcategory',
  'name',
  'position',
  'score',
] as const;

export interface BackupCsvRow {
  category: string;
  race: string;
  ranking_type: string;
  subcategory: string;
  name: string;
  position: string;
  score: string;
}

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      values.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  values.push(current);
  return values;
}

export function parseBackupCsv(csvText: string): BackupCsvRow[] {
  const lines = csvText.replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim() !== '');

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  const headerMismatch = BACKUP_HEADERS.some((header, index) => headers[index] !== header);

  if (headerMismatch) {
    throw new Error('Formato de backup invalido');
  }

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return {
      category: values[0] ?? '',
      race: values[1] ?? '',
      ranking_type: values[2] ?? '',
      subcategory: values[3] ?? '',
      name: values[4] ?? '',
      position: values[5] ?? '',
      score: values[6] ?? '',
    };
  });
}

function nullIfEmpty(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === '' ? null : trimmed;
}

function buildRankingGroupKey(row: Pick<BackupCsvRow, 'category' | 'race' | 'ranking_type' | 'subcategory'>): string {
  return [row.category, row.race, row.ranking_type, row.subcategory].join('|');
}

function defaultMaxPositions(rankingType: string, maxPosition: number): number {
  if (maxPosition > 0) {
    return maxPosition;
  }
  if (rankingType === 'ranks') {
    return 30;
  }
  if (rankingType === 'league') {
    return 12;
  }
  return 10;
}

export async function fetchBackupCsv(): Promise<string> {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables');
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/export-rankings-backup`, {
    method: 'GET',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Backup fetch failed (${response.status})`);
  }

  return response.text();
}

export async function restoreRankingsFromBackupCsv(csvText: string): Promise<void> {
  const rows = parseBackupCsv(csvText);

  if (rows.length === 0) {
    throw new Error('El backup esta vacio');
  }

  const groups = new Map<string, BackupCsvRow[]>();
  for (const row of rows) {
    if (!row.ranking_type.trim()) {
      continue;
    }

    const key = buildRankingGroupKey(row);
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }

  if (groups.size === 0) {
    throw new Error('No hay rankings validos en el backup');
  }

  const { error: deleteError } = await supabase
    .from('rankings')
    .delete()
    .not('ranking_type', 'is', null);

  if (deleteError) {
    throw deleteError;
  }

  const rankingsToInsert = Array.from(groups.entries()).map(([, groupRows]) => {
    const first = groupRows[0];
    const category = nullIfEmpty(first.category);
    const race = nullIfEmpty(first.race);
    const rankingType = first.ranking_type.trim();
    const subcategory = nullIfEmpty(first.subcategory);
    const entryRows = groupRows.filter((row) => row.position.trim() !== '');
    const positions = entryRows
      .map((row) => Number.parseInt(row.position, 10))
      .filter((position) => Number.isFinite(position) && position > 0);
    const maxPosition = positions.length > 0 ? Math.max(...positions) : 0;
    const label = `${race ?? 'league'}:${rankingType}:${subcategory ?? ''}`;

    return {
      category,
      race,
      ranking_type: rankingType,
      subcategory,
      max_positions: defaultMaxPositions(rankingType, maxPosition),
      name: entryRows.length === 0 ? first.name.trim() || label : label,
      updated_at: new Date().toISOString(),
    };
  });

  const { data: insertedRankings, error: insertRankingsError } = await supabase
    .from('rankings')
    .insert(rankingsToInsert)
    .select('id, category, race, ranking_type, subcategory');

  if (insertRankingsError) {
    throw insertRankingsError;
  }

  const rankingIdByKey = new Map<string, string>();
  for (const ranking of insertedRankings ?? []) {
    rankingIdByKey.set(
      buildRankingGroupKey({
        category: ranking.category ?? '',
        race: ranking.race ?? '',
        ranking_type: ranking.ranking_type,
        subcategory: ranking.subcategory ?? '',
      }),
      ranking.id
    );
  }

  const entriesToInsert: Array<{
    ranking_id: string;
    position: number;
    player_name: string;
    comment: string;
    score: number;
  }> = [];

  for (const [key, groupRows] of groups) {
    const rankingId = rankingIdByKey.get(key);
    if (!rankingId) {
      continue;
    }

    for (const row of groupRows) {
      const position = Number.parseInt(row.position, 10);
      const playerName = row.name.trim();

      if (!Number.isFinite(position) || position <= 0 || playerName === '') {
        continue;
      }

      entriesToInsert.push({
        ranking_id: rankingId,
        position,
        player_name: playerName,
        comment: '',
        score: Number.parseInt(row.score, 10) || 0,
      });
    }
  }

  if (entriesToInsert.length > 0) {
    const { error: insertEntriesError } = await supabase.from('ranking_entries').insert(entriesToInsert);

    if (insertEntriesError) {
      throw insertEntriesError;
    }
  }

  clearAllRankingCache();
}
