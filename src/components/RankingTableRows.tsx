import { memo } from 'react';
import { TrendingDown } from 'lucide-react';
import { medalByPosition } from '../assets/medals';
import type { RankingEntry } from '../types';
import { getTierDensityClass } from './rankingTableStyles';

interface RankingTableRowProps {
  entry: RankingEntry;
  isEditing: boolean;
  relegationFrom?: number;
  onEntryChange: (position: number, field: 'player_name' | 'comment', value: string) => void;
}

const RankingTableRow = memo(function RankingTableRow({
  entry,
  isEditing,
  relegationFrom,
  onEntryChange,
}: RankingTableRowProps) {
  const isTop = entry.position <= 3;
  const isRelegation = Boolean(relegationFrom && entry.position >= relegationFrom && !isEditing);
  const isMidTier = !isTop && !isRelegation && entry.position <= 10;

  const rowStateClass = isRelegation
    ? 'fantasy-relegation-row'
    : isTop && !isEditing
    ? `fantasy-top-row fantasy-top-row-${entry.position}`
    : isMidTier
    ? 'fantasy-mid-row'
    : 'fantasy-row';

  const positionClass =
    isTop && !isEditing
      ? ''
      : isMidTier
      ? 'fantasy-position-mid'
      : entry.position > 10
      ? 'fantasy-position-low'
      : 'fantasy-position-mid';

  return (
    <div className={`fantasy-ranking-row ${rowStateClass}`}>
      <div className="fantasy-ranking-pos">
        {isTop && !isEditing ? (
          <div
            className={`fantasy-position-badge ${
              entry.position === 1
                ? 'fantasy-position-badge-gold'
                : entry.position === 2
                ? 'fantasy-position-badge-silver'
                : 'fantasy-position-badge-bronze'
            }`}
          >
            <img
              src={medalByPosition[entry.position as 1 | 2 | 3]}
              alt={`Medalla puesto ${entry.position}`}
              className="ranking-position-medal fantasy-png"
            />
          </div>
        ) : (
          <span className={`fantasy-position ${positionClass}`}>{entry.position}</span>
        )}
      </div>

      <div className="fantasy-ranking-player">
        {isEditing ? (
          <input
            type="text"
            value={entry.player_name}
            onChange={(e) => onEntryChange(entry.position, 'player_name', e.target.value)}
            className="fantasy-input"
            placeholder="Nombre del jugador..."
          />
        ) : (
          <span
            className={entry.player_name ? 'fantasy-player-name' : 'fantasy-player-name-empty'}
          >
            {entry.player_name || 'Sin asignar'}
          </span>
        )}
      </div>

      <div className="fantasy-ranking-meta">
        {isEditing ? (
          <input
            type="text"
            value={entry.comment || ''}
            onChange={(e) => onEntryChange(entry.position, 'comment', e.target.value)}
            className="fantasy-input"
            placeholder="Comentario opcional..."
          />
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="fantasy-comment">{entry.comment || '-'}</span>
            {relegationFrom && entry.position >= relegationFrom && (
              <div className="fantasy-badge-relegation">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm font-medium">Descenso</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

interface RankingTableRowsProps {
  entries: RankingEntry[];
  isEditing: boolean;
  relegationFrom?: number;
  tier?: string;
  onEntryChange: (position: number, field: 'player_name' | 'comment', value: string) => void;
}

export const RankingTableRows = memo(function RankingTableRows({
  entries,
  isEditing,
  relegationFrom,
  tier,
  onEntryChange,
}: RankingTableRowsProps) {
  const densityClass = getTierDensityClass(tier);

  return (
    <div className={`overflow-x-auto ${densityClass}`}>
      <div className="min-w-[520px] fantasy-leaderboard">
        <div className="fantasy-leaderboard-header">
          <div className="fantasy-leaderboard-header-pos">Pos</div>
          <div className="fantasy-leaderboard-header-player">Jugador</div>
          <div className="fantasy-leaderboard-header-meta">Comentario</div>
        </div>

        <div className="fantasy-leaderboard-body">
          {entries.map((entry) => (
            <RankingTableRow
              key={entry.position}
              entry={entry}
              isEditing={isEditing}
              relegationFrom={relegationFrom}
              onEntryChange={onEntryChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
