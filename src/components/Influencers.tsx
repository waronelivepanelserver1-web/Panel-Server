import { RankingTabs, type RankingTabCategory } from './RankingTabs';
import type { RankingSectionHeader } from './rankingTableStyles';
import { rankingRegistry } from '../config/rankingRegistry';
import { influencerIcon } from '../config/rankingCategoryIcons';

interface InfluencersProps {
  race: string;
}

const influencerAccents: Record<string, { accentClass: string; borderAccent: string; bgAccent: string }> = {
  likes: {
    accentClass: 'text-blue-300',
    borderAccent: 'border-blue-500/30',
    bgAccent: 'bg-blue-500/20',
  },
  views: {
    accentClass: 'text-stone-300',
    borderAccent: 'border-stone-500/30',
    bgAccent: 'bg-stone-500/20',
  },
  top: {
    accentClass: 'text-amber-400',
    borderAccent: 'border-amber-500/30',
    bgAccent: 'bg-amber-500/20',
  },
};

const influencerTabCategories: RankingTabCategory[] = rankingRegistry.influencers.map((category) => ({
  id: category.id,
  label: category.label,
  subcategory: category.subcategory,
  icon: influencerIcon(category.label),
}));

function buildInfluencerSectionHeader(category: RankingTabCategory): RankingSectionHeader {
  const accent = influencerAccents[category.id] ?? influencerAccents.top;

  return {
    title: category.label,
    icon: influencerIcon(category.label),
    accentClass: accent.accentClass,
    borderAccent: accent.borderAccent,
    bgAccent: accent.bgAccent,
  };
}

export function Influencers({ race }: InfluencersProps) {
  return (
    <RankingTabs
      race={race}
      rankingType="influencers"
      categories={influencerTabCategories}
      getSectionHeader={buildInfluencerSectionHeader}
    />
  );
}
