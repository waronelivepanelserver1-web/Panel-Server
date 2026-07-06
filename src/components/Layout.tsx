import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AdminLogin } from './AdminLogin';
import { RaceDetailView } from './RaceDetailView';
import { LeaguesView } from './LeaguesView';
import { ConfigPanel } from './ConfigPanel';
import { useAdmin } from '../hooks/useAdmin';

const raceMenuIds = ['orcs', 'elves', 'humans', 'undead', 'pandarians', 'interrazas'];

export function Layout() {
  const [activeView, setActiveView] = useState('orcs');
  const [showLogin, setShowLogin] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isAdmin } = useAdmin();

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleItemClick = (id: string) => {
    if (id === 'config' && !isAdmin) {
      setShowLogin(true);
      setSidebarOpen(false);
      return;
    }
    setActiveView(id);
    setSidebarOpen(false);
    if (raceMenuIds.includes(id)) {
      setSidebarCollapsed(true);
    }
  };

  const handleLoginClick = () => {
    setShowLogin(true);
    setSidebarOpen(false);
  };

  const renderContent = () => {
    if (activeView === 'leagues') {
      return <LeaguesView />;
    }

    if (activeView === 'config') {
      if (isAdmin) {
        return <ConfigPanel />;
      }
      return <RaceDetailView race="orcs" />;
    }

    const raceMap: Record<string, string> = {
      orcs: 'orcs',
      elves: 'elves',
      humans: 'humans',
      undead: 'undead',
      pandarians: 'pandarians',
      interrazas: 'interrazas',
    };

    const race = raceMap[activeView];
    if (race) {
      return <RaceDetailView race={race} />;
    }

    return <RaceDetailView race="orcs" />;
  };

  return (
    <div className="fantasy-shell fantasy-app flex h-screen overflow-hidden">
      <Sidebar
        activeItem={activeView}
        onItemClick={handleItemClick}
        onLoginClick={handleLoginClick}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div className="fantasy-content-chrome relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="fantasy-main flex-1 overflow-y-auto overflow-x-hidden p-4 transition-colors duration-[280ms] sm:p-6">
          {renderContent()}
        </main>
      </div>

      {showLogin && <AdminLogin onClose={() => setShowLogin(false)} />}
    </div>
  );
}
