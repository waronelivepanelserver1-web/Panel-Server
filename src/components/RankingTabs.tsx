import { memo, type ReactNode } from 'react';
import { useRanking } from '../hooks/useRankings';
import { useTabWithUrl } from '../hooks/useTabWithUrl';
import { RankingSkeleton } from './RankingSkeleton';
import { RankingTable } from './RankingTable';
import type { RankingSectionHeader } from './rankingTableStyles';

export interface RankingTabCategory {
  id: string;
  label: string;
  subcategory: string;
  icon?: ReactNode;
}

interface RankingTabPanelProps {
  race: string;
  rankingType: string;
  category: RankingTabCategory;
  isVisible: boolean;
  sectionHeader?: RankingSectionHeader;
  showTierBadges?: boolean;
}

const RankingTabPanel = memo(function RankingTabPanel({
  race,
  rankingType,
  category,
  isVisible,
  sectionHeader,
  showTierBadges = false,
}: RankingTabPanelProps) {
  const { ranking, entries, loading, error, refetch } = useRanking(
    race,
    rankingType,
    category.subcategory
  );

  return (
    <div
      className={`race-tier-panel ${isVisible ? 'race-tier-panel--active' : 'race-tier-panel--hidden'}`}
      aria-hidden={!isVisible}
    >
      {isVisible && (
        <div className="hud-module hud-module--weight-primary race-tier-ranking-module">
          {loading ? (
            <RankingSkeleton />
          ) : (
            <RankingTable
              ranking={ranking}
              entries={entries}
              loading={false}
              error={error}
              refetch={refetch}
              sectionHeader={sectionHeader}
              showTierBadges={showTierBadges}
              tier={showTierBadges ? category.subcategory : undefined}
            />
          )}
        </div>
      )}
    </div>
  );
});

interface RankingTabsProps {
  race: string;
  rankingType: string;
  categories: readonly RankingTabCategory[];
  getSectionHeader?: (category: RankingTabCategory) => RankingSectionHeader | undefined;
  showTierBadges?: boolean;
}

export function RankingTabs({
  race,
  rankingType,
  categories,
  getSectionHeader,
  showTierBadges = false,
}: RankingTabsProps) {
  const validTabs = categories.map((category) => category.id);
  const { activeTab, changeTab } = useTabWithUrl(categories[0]?.id ?? '', validTabs);

  return (
    <div className="race-tier-rankings min-w-0">
      <div className="hud-header race-tier-tabs">
        <div className="fantasy-tabs-bar race-tier-tabs-bar">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => changeTab(category.id)}
              className={`fantasy-tab ${
                activeTab === category.id ? 'fantasy-tab-active' : 'fantasy-tab-inactive'
              }`}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hud-panel hud-panel--full race-tier-rankings-panel">
        {categories.map((category) => (
          <RankingTabPanel
            key={category.id}
            race={race}
            rankingType={rankingType}
            category={category}
            isVisible={activeTab === category.id}
            sectionHeader={getSectionHeader?.(category)}
            showTierBadges={showTierBadges}
          />
        ))}
      </div>
    </div>
  );
}
