import type { ReactNode } from 'react';

export interface RankingSectionHeader {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  accentClass?: string;
  borderAccent?: string;
  bgAccent?: string;
}

export const tierColors: Record<string, { bg: string; border: string; text: string; icon: string }> = {
  bronze: {
    bg: 'bg-gradient-to-br from-amber-800/30 to-amber-950/40 shadow-glow-gold',
    border: 'border-amber-700/50',
    text: 'text-amber-400',
    icon: 'from-amber-600 to-amber-800',
  },
  silver: {
    bg: 'bg-gradient-to-br from-slate-400/25 to-slate-700/30',
    border: 'border-slate-400/50',
    text: 'text-slate-200',
    icon: 'from-slate-300 to-slate-500',
  },
  gold: {
    bg: 'bg-gradient-to-br from-yellow-400/25 to-amber-600/30 shadow-glow-gold',
    border: 'border-yellow-500/50',
    text: 'text-yellow-300',
    icon: 'from-yellow-400 to-amber-500',
  },
  diamond: {
    bg: 'bg-gradient-to-br from-cyan-400/25 to-blue-600/30 shadow-glow-cyan',
    border: 'border-cyan-400/50',
    text: 'text-cyan-300',
    icon: 'from-cyan-400 to-blue-500',
  },
  adamantium: {
    bg: 'bg-gradient-to-br from-purple-400/25 to-indigo-600/30 shadow-glow-purple',
    border: 'border-purple-400/50',
    text: 'text-purple-300',
    icon: 'from-purple-400 to-indigo-500',
  },
};

export function sectionIconBoxClass(borderAccent?: string, bgAccent?: string): string {
  return `fantasy-section-icon ${borderAccent ?? 'border-amber-500/30'} ${bgAccent ?? 'bg-amber-500/15'}`;
}

export function tierIconBoxClass(tier: string): string {
  const style = tierColors[tier];
  if (!style) return sectionIconBoxClass();
  return `fantasy-section-icon ${style.border} ${style.bg}`;
}

const primaryTiers = new Set(['gold', 'diamond', 'adamantium']);
const secondaryTiers = new Set(['bronze']);

export function getTierDensityClass(tier?: string): string {
  if (!tier) return 'ranking-density--normal';
  if (primaryTiers.has(tier)) return 'ranking-density--primary';
  if (secondaryTiers.has(tier)) return 'ranking-density--secondary';
  return 'ranking-density--normal';
}

export function getTierFocusClass(tier: string, activeTier: string | null): string {
  if (!activeTier) return '';
  if (activeTier === tier) return 'ranking-focus--active';
  return 'ranking-focus--dimmed';
}
