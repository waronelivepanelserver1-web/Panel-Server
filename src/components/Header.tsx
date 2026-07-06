import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Clock, Menu } from 'lucide-react';
import { panelImages } from '../assets/panels';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const fetchLastUpdate = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('rankings')
          .select('updated_at')
          .order('updated_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (data?.updated_at) {
          setLastUpdate(new Date(data.updated_at));
        }
      } catch (err) {
        console.error('Error fetching last update:', err);
      }
    };

    fetchLastUpdate();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fantasy-header relative z-10 flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:h-16 lg:flex-nowrap lg:py-0">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        {onMenuClick && (
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={onMenuClick}
            className="fantasy-btn-icon lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <div className="fantasy-icon-box shrink-0 p-2 wc-emblem">
          <img
            src={panelImages.rankings}
            alt="Rankings"
            className="h-10 w-10 object-contain"
          />
        </div>

        <div className="min-w-0">
          <h1 className="war-title truncate text-base sm:text-lg">
            War One Live
          </h1>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-6">
        <div className="fantasy-clock-badge">
          <Clock className="h-4 w-4 shrink-0 text-slate-500" />
          <span className="whitespace-nowrap text-sm text-slate-400/90">
            {currentTime.toLocaleTimeString('es-ES', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </span>
        </div>

        {lastUpdate && (
          <div className="min-w-0 text-right">
            <p className="fantasy-meta">Ultima actualizacion</p>
            <p className="truncate text-sm font-display font-semibold text-amber-300">
              {lastUpdate.toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
