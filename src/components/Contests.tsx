import { RankingTabs, type RankingTabCategory } from './RankingTabs';
import type { RankingSectionHeader } from './rankingTableStyles';
import { rankingRegistry } from '../config/rankingRegistry';
import { contestIcons } from '../config/rankingCategoryIcons';

interface ContestsProps {
  race: string;
}

const contestAccents: Record<string, { accentClass: string; borderAccent: string; bgAccent: string }> = {
  chica_halloween: {
    accentClass: 'text-orange-400',
    borderAccent: 'border-orange-500/30',
    bgAccent: 'bg-orange-500/20',
  },
  chica_navidad: {
    accentClass: 'text-red-400',
    borderAccent: 'border-red-500/30',
    bgAccent: 'bg-red-500/20',
  },
  chica_primavera: {
    accentClass: 'text-pink-400',
    borderAccent: 'border-pink-400/30',
    bgAccent: 'bg-pink-400/20',
  },
  mas_linda: {
    accentClass: 'text-rose-400',
    borderAccent: 'border-rose-500/30',
    bgAccent: 'bg-rose-500/20',
  },
  mas_popular: {
    accentClass: 'text-yellow-400',
    borderAccent: 'border-yellow-500/30',
    bgAccent: 'bg-yellow-500/20',
  },
  mas_sexy: {
    accentClass: 'text-fuchsia-400',
    borderAccent: 'border-fuchsia-500/30',
    bgAccent: 'bg-fuchsia-500/20',
  },
};

const contestTabCategories: RankingTabCategory[] = rankingRegistry.contests.map((category) => ({
  id: category.id,
  label: category.label,
  subcategory: category.subcategory,
  icon: contestIcons[category.id],
}));

function buildContestSectionHeader(category: RankingTabCategory): RankingSectionHeader {
  const accent = contestAccents[category.id] ?? contestAccents.chica_halloween;

  return {
    title: category.label,
    icon: contestIcons[category.id],
    accentClass: accent.accentClass,
    borderAccent: accent.borderAccent,
    bgAccent: accent.bgAccent,
  };
}

export function Contests({ race }: ContestsProps) {
  return (
    <RankingTabs
      race={race}
      rankingType="contests"
      categories={contestTabCategories}
      getSectionHeader={buildContestSectionHeader}
    />
  );
}
