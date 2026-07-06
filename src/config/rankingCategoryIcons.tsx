import { Ghost, Flower2, PartyPopper, Heart, Star, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { panelImages } from '../assets/panels';

export const contestIcons: Record<string, ReactNode> = {
  chica_halloween: <Ghost className="h-5 w-5 shrink-0" />,
  chica_navidad: <PartyPopper className="h-5 w-5 shrink-0" />,
  chica_primavera: <Flower2 className="h-5 w-5 shrink-0" />,
  mas_linda: <Heart className="h-5 w-5 shrink-0" />,
  mas_popular: <Star className="h-5 w-5 shrink-0" />,
  mas_sexy: <Sparkles className="h-5 w-5 shrink-0" />,
};

export function influencerIcon(label: string): ReactNode {
  return (
    <img
      src={panelImages.influencers}
      alt={label}
      className="fantasy-png shrink-0 object-contain"
    />
  );
}
