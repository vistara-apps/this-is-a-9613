import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { CustomerArchetypes } from './components/CustomerArchetypes';
import { Experiments } from './components/Experiments';
import { Connectors } from './components/Connectors';
import { Playbooks } from './components/Playbooks';
import { Settings } from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'archetypes':
        return <CustomerArchetypes />;
      case 'experiments':
        return <Experiments />;
      case 'connectors':
        return <Connectors />;
      case 'playbooks':
        return <Playbooks />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="flex">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-[1280px] mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;