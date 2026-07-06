import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { persistRankingEntries } from '../lib/rankingPersistence';
import { fetchRankingVersions } from '../lib/rankingQueries';
import { cloneRankingEntries } from '../utils/rankingEntries';
import { getErrorMessage } from '../utils/supabaseErrors';
import type { Ranking, RankingEntry, RankingVersion } from '../types';

interface UseRankingEditorOptions {
  confirmOnSave?: boolean;
}

export function useRankingEditor(
  ranking: Ranking | null,
  initialEntries: RankingEntry[],
  refetch: () => void | Promise<void>,
  options: UseRankingEditorOptions = {}
) {
  const { confirmOnSave = false } = options;
  const [isEditing, setIsEditing] = useState(false);
  const [editedEntries, setEditedEntries] = useState<RankingEntry[]>([]);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [versions, setVersions] = useState<RankingVersion[]>([]);
  const [showVersions, setShowVersions] = useState(false);
  const versionsAbortRef = useRef<AbortController | null>(null);

  const fetchVersions = useCallback(async () => {
    if (!ranking) {
      setVersions([]);
      return;
    }

    versionsAbortRef.current?.abort();
    const controller = new AbortController();
    versionsAbortRef.current = controller;

    try {
      const data = await fetchRankingVersions(ranking.id);

      if (controller.signal.aborted) {
        return;
      }

      setVersions(data);
    } catch (err) {
      if (controller.signal.aborted) {
        return;
      }

      console.error('Error fetching versions:', err);
      setVersions([]);
      setActionError(getErrorMessage(err, 'Error al cargar versiones'));
    }
  }, [ranking]);

  useEffect(() => {
    if (isEditing) {
      setEditedEntries(cloneRankingEntries(initialEntries));
    }
  }, [isEditing, initialEntries]);

  useEffect(() => {
    if (ranking && isEditing) {
      void fetchVersions();
    } else {
      setVersions([]);
    }

    return () => {
      versionsAbortRef.current?.abort();
    };
  }, [ranking, isEditing, fetchVersions]);

  const handleEntryChange = useCallback(
    (position: number, field: 'player_name' | 'comment', value: string) => {
      setEditedEntries((prev) =>
        prev.map((entry) => (entry.position === position ? { ...entry, [field]: value } : entry))
      );
    },
    []
  );

  const handleSave = useCallback(async () => {
    if (!ranking) return;
    setSaving(true);
    setActionError(null);

    if (confirmOnSave && !confirm('Guardar cambios? Esto reemplazara el ranking actual.')) {
      setSaving(false);
      return;
    }

    try {
      await persistRankingEntries(ranking.id, editedEntries);
      setIsEditing(false);
      await refetch();
    } catch (err) {
      console.error('Error saving:', err);
      setActionError(getErrorMessage(err, 'Error al guardar el ranking'));
    } finally {
      setSaving(false);
    }
  }, [ranking, editedEntries, confirmOnSave, refetch]);

  const handleRestore = useCallback(
    async (version: RankingVersion) => {
      if (
        !ranking ||
        !confirm('¿Seguro que deseas restaurar esta version? Se guardara la version actual como respaldo.')
      ) {
        return;
      }

      setSaving(true);
      setActionError(null);

      try {
        await persistRankingEntries(ranking.id, version.entries_data ?? []);
        setShowVersions(false);
        setIsEditing(false);
        await refetch();
      } catch (err) {
        console.error('Error restoring:', err);
        setActionError(getErrorMessage(err, 'Error al restaurar la version'));
      } finally {
        setSaving(false);
      }
    },
    [ranking, refetch]
  );

  const handleCancel = useCallback(() => {
    setIsEditing(false);
    setShowVersions(false);
    setActionError(null);
  }, []);

  const displayEntries = useMemo(
    () => (isEditing ? editedEntries : initialEntries),
    [isEditing, editedEntries, initialEntries]
  );

  return {
    isEditing,
    setIsEditing,
    saving,
    actionError,
    versions,
    showVersions,
    setShowVersions,
    displayEntries,
    handleEntryChange,
    handleSave,
    handleRestore,
    handleCancel,
  };
}
