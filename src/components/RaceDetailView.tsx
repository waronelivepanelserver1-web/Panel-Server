import { useState } from 'react';
import { RaceRankings } from './RaceRankings';
import { Contests } from './Contests';
import { Influencers } from './Influencers';
import { RaceBanner } from './RaceBanner';
import { raceImages } from '../assets/races';
import { raceBackgrounds } from '../assets/backgrounds';
import { panelImages } from '../assets/panels';

interface RaceDetailViewProps {
  race: string;
}

const tabs = [
  { id: 'ranks', label: 'Rangos', panelKey: 'rankings' as const },
  { id: 'contests', label: 'Concursos', panelKey: 'contests' as const },
  { id: 'influencers', label: 'Influencers', panelKey: 'influencers' as const },
];

const racePanelClass: Record<string, string> = {
  orcs: 'fantasy-panel-race-orcs',
  elves: 'fantasy-panel-race-elves',
  humans: 'fantasy-panel-race-humans',
  undead: 'fantasy-panel-race-undead',
  pandarians: 'fantasy-panel-race-pandarians',
  interrazas: 'fantasy-panel-race-interrazas',
};

const raceTextColors: Record<string, string> = {
  orcs: 'text-amber-200',
  elves: 'text-stone-300',
  humans: 'text-blue-300',
  undead: 'text-purple-300',
  pandarians: 'text-amber-300',
  interrazas: 'text-slate-300',
};

const raceTitles: Record<string, { en: string; es: string }> = {
  orcs: { en: 'Orcs', es: 'Orcos' },
  elves: { en: 'Elves', es: 'Elfos' },
  humans: { en: 'Humans', es: 'Humanos' },
  undead: { en: 'Undead', es: 'Muertos Vivientes' },
  pandarians: { en: 'Pandarians', es: 'Pandaren' },
  interrazas: { en: 'Cross-Race', es: 'Interrazas' },
};

const raceImageKey: Record<string, keyof typeof raceImages> = {
  orcs: 'orc',
  elves: 'elf',
  humans: 'human',
  undead: 'undead',
  pandarians: 'pandaren',
  interrazas: 'mixed',
};

const raceBannerKey: Record<string, keyof typeof raceBackgrounds> = {
  orcs: 'orc',
  elves: 'elf',
  humans: 'human',
  undead: 'undead',
  pandarians: 'pandaren',
  interrazas: 'mixed',
};

export function RaceDetailView({ race }: RaceDetailViewProps) {
  const [activeTab, setActiveTab] = useState('ranks');

  const panelClass = racePanelClass[race] || racePanelClass.orcs;
  const titleColor = raceTextColors[race] || raceTextColors.orcs;
  const title = raceTitles[race] || raceTitles.orcs;
  const imageKey = raceImageKey[race] ?? 'orc';
  const bannerKey = raceBannerKey[race] ?? 'orc';

  return (
    <div className={`fantasy-panel-view fantasy-panel-view--race animate-fadeIn ${panelClass}`}>
      <RaceBanner src={raceBackgrounds[bannerKey]} alt={title.es} />

      <div className="fantasy-page-header wc-plate-header race-identity-header flex items-start gap-4">
        <div className="wc-race-header-emblem wc-emblem">
          <img
            src={raceImages[imageKey]}
            alt={race}
            className="fantasy-png h-12 w-12 object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className={`fantasy-title ${titleColor}`}>{title.es}</h1>
          <p className="fantasy-subtitle">
            Rankings y estadisticas de {title.es.toLowerCase()}
          </p>
        </div>
      </div>

      <div className="hud-container">
        <div className="hud-header race-detail-tabs">
          <div className="fantasy-tabs-bar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`fantasy-tab ${
                  activeTab === tab.id ? 'fantasy-tab-active' : 'fantasy-tab-inactive'
                }`}
              >
                <img
                  src={panelImages[tab.panelKey]}
                  alt={tab.label}
                  className="fantasy-png h-10 w-10 shrink-0 object-contain"
                />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="animate-slideIn min-w-0">
          {activeTab === 'ranks' && <RaceRankings race={race} />}
          {activeTab === 'contests' && <Contests race={race} />}
          {activeTab === 'influencers' && <Influencers race={race} />}
        </div>
      </div>
    </div>
  );
}
