import { useState } from 'react';
import { Leagues } from './Leagues';
import { panelImages } from '../assets/panels';

const leagues = [
  { id: 'individual', label: 'Individual', subtitle: 'Jugadores solos', color: 'from-blue-500 to-cyan-500' },
  { id: 'clanes', label: 'Clanes', subtitle: 'Equipos completos', color: 'from-amber-500 to-orange-500' },
  { id: 'duo', label: 'Duo', subtitle: 'Parejas', color: 'from-purple-500 to-pink-500' },
  { id: 'trio', label: 'Trio', subtitle: 'Trios', color: 'from-stone-500 to-amber-600' },
];

export function LeaguesView() {
  const [activeLeague, setActiveLeague] = useState('individual');

  return (
    <div className="fantasy-panel-view fantasy-glow-purple animate-fadeIn">
      <div className="hud-container">
        <div className="hud-header">
          <div className="fantasy-page-header wc-plate-header flex items-start gap-4">
            <div className="wc-race-header-emblem wc-emblem">
              <img
                src={panelImages.leagues}
                alt="Ligas"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <h1 className="fantasy-title text-purple-300">Ligas</h1>
              <p className="fantasy-subtitle">Competencias y torneos del servidor</p>
            </div>
          </div>
        </div>

        <div className="hud-body animate-slideIn">
          <div className="hud-panel hud-panel--side">
            <div className="hud-module-stack">
              {leagues.map((league) => (
                <button
                  key={league.id}
                  onClick={() => setActiveLeague(league.id)}
                  className={`fantasy-league-tab ${
                    activeLeague === league.id
                      ? `fantasy-league-tab-active ${league.color}`
                      : 'fantasy-league-tab-inactive'
                  }`}
                >
                  <div className={`mb-2 inline-flex rounded-lg p-2 wc-emblem ${
                    activeLeague === league.id ? 'bg-white/20' : 'bg-slate-700/50'
                  }`}>
                    <img
                      src={panelImages.leagues}
                      alt={league.label}
                      className={`h-10 w-10 object-contain ${
                        activeLeague === league.id ? 'opacity-100' : 'opacity-60'
                      }`}
                    />
                  </div>
                  <h3 className={`fantasy-section-title text-base ${
                    activeLeague === league.id ? 'text-white' : 'text-slate-300'
                  }`}>
                    {league.label}
                  </h3>
                  <p className={`text-sm ${activeLeague === league.id ? 'text-white/85' : 'fantasy-subtitle'}`}>
                    {league.subtitle}
                  </p>
                  {activeLeague === league.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="hud-panel hud-panel--main">
            <Leagues leagueId={activeLeague} />
          </div>
        </div>
      </div>
    </div>
  );
}
