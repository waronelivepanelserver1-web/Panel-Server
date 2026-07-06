import { useState, useRef, useLayoutEffect } from 'react';
import {
  ChevronRight,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAdmin } from '../hooks/useAdmin';
import { raceImages } from '../assets/races';
import { panelImages } from '../assets/panels';

interface SidebarProps {
  activeItem: string;
  onItemClick: (id: string) => void;
  onLoginClick: () => void;
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const menuItems = [
  { id: 'orcs', label: 'Orcos', race: 'orcs' },
  { id: 'elves', label: 'Elfos', race: 'elves' },
  { id: 'humans', label: 'Humanos', race: 'humans' },
  { id: 'undead', label: 'Muertos Vivientes', race: 'undead' },
  { id: 'pandarians', label: 'Pandaren', race: 'pandarians' },
  { id: 'interrazas', label: 'Interrazas', race: 'interrazas' },
  { id: 'leagues', label: 'Ligas', isLeague: true },
];

const raceActiveClass: Record<string, string> = {
  orcs: 'fantasy-nav-active-orcs',
  elves: 'fantasy-nav-active-elves',
  humans: 'fantasy-nav-active-humans',
  undead: 'fantasy-nav-active-undead',
  pandarians: 'fantasy-nav-active-pandarians',
  interrazas: 'fantasy-nav-active-interrazas',
  leagues: 'fantasy-nav-active-leagues',
  config: 'fantasy-nav-active-config',
};

const raceImageKey: Record<string, keyof typeof raceImages> = {
  orcs: 'orc',
  elves: 'elf',
  humans: 'human',
  undead: 'undead',
  pandarians: 'pandaren',
  interrazas: 'mixed',
};

export function Sidebar({
  activeItem,
  onItemClick,
  onLoginClick,
  isOpen,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const { isAdmin, logout } = useAdmin();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const navScrollRef = useRef(0);

  const handleToggleCollapse = () => {
    if (navRef.current) {
      navScrollRef.current = navRef.current.scrollTop;
    }
    onToggleCollapse?.();
  };

  useLayoutEffect(() => {
    if (navRef.current) {
      navRef.current.scrollTop = navScrollRef.current;
    }
  }, [isCollapsed]);

  const handleNavScroll = () => {
    if (navRef.current) {
      navScrollRef.current = navRef.current.scrollTop;
    }
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Cerrar menu"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fantasy-sidebar fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isCollapsed ? 'fantasy-sidebar--collapsed' : 'fantasy-sidebar--expanded'}`}
      >
        <div className="fantasy-sidebar-header">
          <button
            type="button"
            aria-label={isCollapsed ? 'Expandir menu' : 'Colapsar menu'}
            onClick={handleToggleCollapse}
            data-sidebar-tooltip={isCollapsed ? 'Expandir menu' : 'Colapsar menu'}
            className="fantasy-sidebar-toggle fantasy-nav-item hidden lg:flex"
          >
            <div className="fantasy-nav-icon wc-emblem fantasy-nav-icon-inactive">
              <Menu className="h-5 w-5" />
            </div>
          </button>
          <div className="fantasy-sidebar-brand">
            <div className="fantasy-icon-box h-10 w-10 shrink-0 wc-emblem">
              <img
                src={panelImages.rankings}
                alt="Rankings"
                className="fantasy-png h-10 w-10 object-contain"
              />
            </div>
            <div className="fantasy-sidebar-brand-text min-w-0">
              <h2 className="fantasy-section-title truncate text-base">Rankings</h2>
              <p className="fantasy-meta text-amber-200/40">Warcraft Server</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Cerrar menu"
            onClick={onClose}
            className="fantasy-sidebar-close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          ref={navRef}
          onScroll={handleNavScroll}
          className="fantasy-sidebar-nav"
        >
          <div className="fantasy-sidebar-section">
            <span className="fantasy-sidebar-section-label">Razas</span>
          </div>

          {menuItems.map((item) => {
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                data-sidebar-tooltip={item.label}
                className={`group fantasy-nav-item ${
                  isActive
                    ? `fantasy-nav-active ${raceActiveClass[item.id]}`
                    : ''
                }`}
              >
                <div
                  className={`fantasy-nav-icon wc-emblem ${
                    isActive ? 'fantasy-nav-icon-active' : 'fantasy-nav-icon-inactive'
                  }`}
                >
                  {item.race ? (
                    <img
                      src={raceImages[raceImageKey[item.race] ?? 'orc']}
                      alt={item.label}
                      className="fantasy-png h-10 w-10 object-contain"
                    />
                  ) : (
                    <img
                      src={panelImages.leagues}
                      alt="Ligas"
                      className="fantasy-png h-10 w-10 object-contain"
                    />
                  )}
                </div>
                <span className="fantasy-nav-label">{item.label}</span>
                {hoveredItem === item.id && !isActive && (
                  <ChevronRight className="fantasy-nav-chevron animate-pulse" />
                )}
              </button>
            );
          })}

          <div className="fantasy-section-divider">
            <span className="fantasy-sidebar-section-label">Administracion</span>
          </div>

          {isAdmin && (
            <button
              onClick={() => onItemClick('config')}
              data-sidebar-tooltip="Administracion"
              className={`group fantasy-nav-item ${
                activeItem === 'config'
                  ? `fantasy-nav-active ${raceActiveClass.config}`
                  : ''
              }`}
            >
              <div
                className={`fantasy-nav-icon wc-emblem ${
                  activeItem === 'config' ? 'fantasy-nav-icon-active' : 'fantasy-nav-icon-inactive'
                }`}
              >
                <img
                  src={panelImages.admin}
                  alt="Configuracion"
                  className="fantasy-png h-10 w-10 object-contain"
                />
              </div>
              <span className="fantasy-nav-label">Configuracion</span>
            </button>
          )}
        </nav>

        <div className="fantasy-sidebar-footer">
          {isAdmin ? (
            <div className="space-y-3">
              <div
                className="fantasy-sidebar-admin-badge"
                data-sidebar-tooltip="Modo Admin"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="fantasy-sidebar-footer-text text-sm font-semibold tracking-wide text-emerald-300">
                  Modo Admin
                </span>
              </div>
              <button
                onClick={logout}
                data-sidebar-tooltip="Cerrar sesion"
                className="fantasy-btn-sidebar-logout"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span className="fantasy-sidebar-footer-text text-sm">Cerrar sesion</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              data-sidebar-tooltip="Acceso Admin"
              className="fantasy-btn-sidebar-login"
            >
              <LogIn className="h-4 w-4 shrink-0" />
              <span className="fantasy-sidebar-footer-text font-medium">Acceso Admin</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
