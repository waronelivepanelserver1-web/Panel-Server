import { memo, useCallback } from 'react';
import { Save, RotateCcw, X, Edit2, Loader2, AlertCircle } from 'lucide-react';
import { tierImages } from '../assets/tiers';
import { useAdmin } from '../hooks/useAdmin';
import { useRankingEditor } from '../hooks/useRankingEditor';
import type { Ranking, RankingEntry } from '../types';
import { RankingTableRows } from './RankingTableRows';
import { tierColors, sectionIconBoxClass, tierIconBoxClass, type RankingSectionHeader } from './rankingTableStyles';

interface RankingTableProps {
  ranking: Ranking | null;
  entries: RankingEntry[];
  loading: boolean;
  error: string | null;
  refetch: () => void | Promise<void>;
  showTierBadges?: boolean;
  tier?: string;
  sectionHeader?: RankingSectionHeader;
  confirmOnSave?: boolean;
  relegationFrom?: number;
  onTierHeaderClick?: () => void;
}

export const RankingTable = memo(function RankingTable({
  ranking,
  entries: initialEntries,
  loading,
  error,
  refetch,
  showTierBadges = false,
  tier,
  sectionHeader,
  confirmOnSave = false,
  relegationFrom,
  onTierHeaderClick,
}: RankingTableProps) {
  const { isAdmin } = useAdmin();
  const {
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
  } = useRankingEditor(ranking, initialEntries, refetch, { confirmOnSave });

  const stopFocusBubble = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  const tierStyle = tier ? tierColors[tier] : null;

  const toggleVersions = useCallback(() => {
    setShowVersions((current) => !current);
  }, [setShowVersions]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="fantasy-alert-error-block">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <span>{error}</span>
      </div>
    );
  }

  if (!ranking) {
    return (
      <div className="fantasy-empty-state">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <span>Ranking no disponible</span>
      </div>
    );
  }

  return (
    <div className="fantasy-table-stack">
      {sectionHeader && (
        <div className="fantasy-section-header wc-plate-header">
          {sectionHeader.icon && (
            <div
              className={`${sectionIconBoxClass(sectionHeader.borderAccent, sectionHeader.bgAccent)} wc-emblem`}
            >
              <span className={sectionHeader.accentClass || 'text-amber-400'}>{sectionHeader.icon}</span>
            </div>
          )}
          <div>
            <h3 className={`fantasy-section-title ${sectionHeader.accentClass || 'text-white'}`}>
              {sectionHeader.title}
            </h3>
            {sectionHeader.subtitle && (
              <p className="fantasy-subtitle">{sectionHeader.subtitle}</p>
            )}
          </div>
        </div>
      )}

      {tier && tierStyle && showTierBadges && (
        <div
          className={`fantasy-section-header wc-plate-header ${onTierHeaderClick ? 'ranking-tier-header--selectable' : ''}`}
          onClick={onTierHeaderClick}
          onKeyDown={
            onTierHeaderClick
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onTierHeaderClick();
                  }
                }
              : undefined
          }
          role={onTierHeaderClick ? 'button' : undefined}
          tabIndex={onTierHeaderClick ? 0 : undefined}
        >
          <div className={`${tierIconBoxClass(tier)} wc-emblem`}>
            <img
              src={tierImages[tier as keyof typeof tierImages]}
              alt={tier}
              className="h-12 w-12 object-contain"
            />
          </div>
          <div>
            <h3 className={`fantasy-section-title capitalize ${tierStyle.text}`}>{tier}</h3>
            <p className="fantasy-subtitle">{ranking.max_positions} posiciones</p>
          </div>
        </div>
      )}

      {actionError && (
        <div className="fantasy-alert-error-block" onClick={stopFocusBubble}>
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm">{actionError}</span>
        </div>
      )}

      {isAdmin && (
        <div className="flex flex-wrap items-center gap-2" onClick={stopFocusBubble}>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="fantasy-btn fantasy-btn-gold"
            >
              <Edit2 className="w-4 h-4" />
              Editar
            </button>
          ) : (
            <>
              <button
                onClick={handleSave}
                disabled={saving}
                className="fantasy-btn fantasy-btn-green disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                Guardar
              </button>
              <button
                onClick={toggleVersions}
                className="fantasy-btn fantasy-btn-blue"
              >
                <RotateCcw className="w-4 h-4" />
                Restaurar
              </button>
              <button
                onClick={handleCancel}
                disabled={saving}
                className="fantasy-btn fantasy-btn-red disabled:opacity-50"
              >
                <X className="w-4 h-4" />
                Cancelar
              </button>
            </>
          )}
        </div>
      )}

      {showVersions && versions.length > 0 && (
        <div className="fantasy-version-panel" onClick={stopFocusBubble}>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-200/80">Versiones anteriores</h4>
          <div className="max-h-48 space-y-2 overflow-y-auto">
            {versions.map((version) => (
              <button
                key={version.id}
                onClick={() => handleRestore(version)}
                disabled={saving}
                className="fantasy-version-item"
              >
                <div>
                  <span className="text-slate-300">Version #{version.version_number}</span>
                  <span className="text-slate-500 text-sm ml-2">
                    {new Date(version.created_at).toLocaleString('es-ES')}
                  </span>
                </div>
                <RotateCcw className="w-4 h-4 text-blue-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      <div onClick={isEditing ? stopFocusBubble : undefined}>
        <RankingTableRows
          entries={displayEntries}
          isEditing={isEditing}
          relegationFrom={relegationFrom}
          tier={tier}
          onEntryChange={handleEntryChange}
        />
      </div>
    </div>
  );
});
