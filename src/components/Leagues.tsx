import { memo, useMemo } from 'react';
import { useRanking } from '../hooks/useRankings';
import { RankingTable } from './RankingTable';
import type { RankingSectionHeader } from './rankingTableStyles';
import { panelImages } from '../assets/panels';

interface LeaguesProps {
  leagueId: string;
}

const leagueInfo: Record<
  string,
  { title: string; subtitle: string; accentClass: string; borderAccent: string; bgAccent: string }
> = {
  individual: {
    title: 'Liga Individual',
    subtitle: 'Jugadores solos',
    accentClass: 'text-blue-400',
    borderAccent: 'border-blue-500/30',
    bgAccent: 'bg-blue-500/20',
  },
  clanes: {
    title: 'Liga de Clanes',
    subtitle: 'Equipos completos',
    accentClass: 'text-amber-400',
    borderAccent: 'border-amber-500/30',
    bgAccent: 'bg-amber-500/20',
  },
  duo: {
    title: 'Liga Duo',
    subtitle: 'Parejas',
    accentClass: 'text-purple-400',
    borderAccent: 'border-purple-500/30',
    bgAccent: 'bg-purple-500/20',
  },
  trio: {
    title: 'Liga Trio',
    subtitle: 'Trios',
    accentClass: 'text-green-400',
    borderAccent: 'border-green-500/30',
    bgAccent: 'bg-green-500/20',
  },
};

function buildLeagueSectionHeader(leagueId: string): RankingSectionHeader {
  const info = leagueInfo[leagueId] || leagueInfo.individual;

  return {
    title: info.title,
    subtitle: info.subtitle,
    icon: (
      <img src={panelImages.leagues} alt="Ligas" className="h-10 w-10 object-contain" />
    ),
    accentClass: info.accentClass,
    borderAccent: info.borderAccent,
    bgAccent: info.bgAccent,
  };
}

export const Leagues = memo(function Leagues({ leagueId }: LeaguesProps) {
  const { ranking, entries, loading, error, refetch } = useRanking(null, 'league', leagueId);
  const sectionHeader = useMemo(() => buildLeagueSectionHeader(leagueId), [leagueId]);

  return (
    <div className="hud-module hud-module--weight-primary">
      <RankingTable
        ranking={ranking}
        entries={entries}
        loading={loading}
        error={error}
        refetch={refetch}
        sectionHeader={sectionHeader}
        confirmOnSave
        relegationFrom={10}
      />
    </div>
  );
});
