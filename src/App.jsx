import { useState } from 'react';
import TopBar from './components/TopBar';
import FilterPanel from './components/FilterPanel';
import RosterPanel from './components/RosterPanel';
import DetailPanel from './components/DetailPanel';
import BottomBar from './components/BottomBar';
import { scholars, filters } from './data/scholars';
import './App.css';

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const activeScholar = scholars.find(s => s.id === activeId);

  return (
    <div className="app-shell">
      <TopBar />
      <main className="main-workspace">
        <FilterPanel filters={filters} />
        <RosterPanel scholars={scholars} activeId={activeId} onSelect={setActiveId} />
        <DetailPanel scholar={activeScholar} />
      </main>
      <BottomBar
        portfolioCount={2}
        totalCommitment={73000}
        scholarName={activeScholar?.firstName || ''}
      />
    </div>
  );
}
