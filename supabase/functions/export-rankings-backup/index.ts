import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const CSV_HEADERS = [
  'category',
  'race',
  'ranking_type',
  'subcategory',
  'name',
  'position',
  'score',
] as const;

type CsvRow = Record<(typeof CSV_HEADERS)[number], string | number>;

interface RankingRow {
  id: string;
  category: string | null;
  race: string | null;
  ranking_type: string;
  subcategory: string | null;
  name: string | null;
}

interface EntryRow {
  ranking_id: string;
  position: number | null;
  player_name: string | null;
  name: string | null;
  score: number | null;
}

function escapeCsv(value: unknown): string {
  const str = value == null ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCsv(rows: CsvRow[]): string {
  const lines = [CSV_HEADERS.join(',')];
  for (const row of rows) {
    lines.push(CSV_HEADERS.map((header) => escapeCsv(row[header])).join(','));
  }
  return lines.join('\r\n');
}

function entryDisplayName(entry: EntryRow): string {
  return (entry.player_name ?? entry.name ?? '').trim();
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return new Response('Method not allowed', {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'text/plain' },
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !serviceRoleKey) {
      return new Response('Missing Supabase configuration', {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'text/plain' },
      });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { data: rankings, error: rankingsError } = await supabase
      .from('rankings')
      .select('id, category, race, ranking_type, subcategory, name')
      .order('ranking_type', { ascending: true })
      .order('race', { ascending: true })
      .order('subcategory', { ascending: true });

    if (rankingsError) {
      throw rankingsError;
    }

    const { data: entries, error: entriesError } = await supabase
      .from('ranking_entries')
      .select('ranking_id, position, player_name, name, score')
      .order('ranking_id', { ascending: true })
      .order('position', { ascending: true });

    if (entriesError) {
      throw entriesError;
    }

    const entriesByRanking = new Map<string, EntryRow[]>();
    for (const entry of (entries ?? []) as EntryRow[]) {
      const list = entriesByRanking.get(entry.ranking_id) ?? [];
      list.push(entry);
      entriesByRanking.set(entry.ranking_id, list);
    }

    const csvRows: CsvRow[] = [];

    for (const ranking of (rankings ?? []) as RankingRow[]) {
      const rankingEntries = entriesByRanking.get(ranking.id) ?? [];

      if (rankingEntries.length === 0) {
        csvRows.push({
          category: ranking.category ?? '',
          race: ranking.race ?? '',
          ranking_type: ranking.ranking_type,
          subcategory: ranking.subcategory ?? '',
          name: ranking.name ?? '',
          position: '',
          score: '',
        });
        continue;
      }

      for (const entry of rankingEntries) {
        csvRows.push({
          category: ranking.category ?? '',
          race: ranking.race ?? '',
          ranking_type: ranking.ranking_type,
          subcategory: ranking.subcategory ?? '',
          name: entryDisplayName(entry),
          position: entry.position ?? '',
          score: entry.score ?? 0,
        });
      }
    }

    const csv = buildCsv(csvRows);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filename = `rankings-backup-${dateStamp}.csv`;

    return new Response(csv, {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('export-rankings-backup error:', error);
    return new Response('Failed to export rankings backup', {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'text/plain' },
    });
  }
});
