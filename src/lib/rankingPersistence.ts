import { supabase } from './supabase';
import { prepareEntriesForInsert } from '../utils/rankingEntries';
import type { RankingEntry } from '../types';

export async function persistRankingEntries(
  rankingId: string,
  entries: RankingEntry[]
): Promise<void> {
  const { data: currentEntries, error: fetchError } = await supabase
    .from('ranking_entries')
    .select('*')
    .eq('ranking_id', rankingId);

  if (fetchError) throw fetchError;

  const { count, error: countError } = await supabase
    .from('ranking_versions')
    .select('*', { count: 'exact', head: true })
    .eq('ranking_id', rankingId);

  if (countError) throw countError;

  const { error: versionError } = await supabase.from('ranking_versions').insert({
    ranking_id: rankingId,
    version_number: (count || 0) + 1,
    entries_data: currentEntries ?? [],
    created_by: 'admin',
  });

  if (versionError) throw versionError;

  const { error: deleteError } = await supabase
    .from('ranking_entries')
    .delete()
    .eq('ranking_id', rankingId);

  if (deleteError) throw deleteError;

  const entriesToInsert = prepareEntriesForInsert(rankingId, entries);

  if (entriesToInsert.length > 0) {
    const { error: insertError } = await supabase.from('ranking_entries').insert(entriesToInsert);

    if (insertError) throw insertError;
  }

  const { error: updateError } = await supabase
    .from('rankings')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', rankingId);

  if (updateError) throw updateError;
}
