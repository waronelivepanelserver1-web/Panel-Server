import { contestCategories } from './contestCategories';
import { influencerCategories } from './influencerCategories';

export const rankingRegistry = {
  contests: contestCategories,
  influencers: influencerCategories,
} as const;

/** UI/cache subcategory → Supabase rankings.subcategory column */
export const rankingSubcategoryDbMap: Record<string, string> = {
  influencer_likes: 'likes',
  influencer_views: 'visits',
  influencer_top: 'best',
};

export function resolveRankingSubcategory(subcategory: string | null): string | null {
  if (!subcategory) return null;
  return rankingSubcategoryDbMap[subcategory] ?? subcategory;
}
