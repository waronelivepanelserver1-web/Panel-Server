import { RankingTabs, type RankingTabCategory } from './RankingTabs';
import { tierImages } from '../assets/tiers';

interface RaceRankingsProps {
  race: string;
}

const tierTabCategories: RankingTabCategory[] = [
  { id: 'adamantium', label: 'Adamantium', subcategory: 'adamantium' },
  { id: 'diamond', label: 'Diamante', subcategory: 'diamond' },
  { id: 'gold', label: 'Oro', subcategory: 'gold' },
  { id: 'silver', label: 'Plata', subcategory: 'silver' },
  { id: 'bronze', label: 'Bronce', subcategory: 'bronze' },
].map((tab) => ({
  ...tab,
  icon: (
    <img
      src={tierImages[tab.id as keyof typeof tierImages]}
      alt={tab.label}
      className="fantasy-png shrink-0 object-contain"
    />
  ),
}));

export function RaceRankings({ race }: RaceRankingsProps) {
  return (
    <RankingTabs
      race={race}
      rankingType="ranks"
      categories={tierTabCategories}
      showTierBadges
    />
  );
}
