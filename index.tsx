
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import ScriptView from './components/ScriptView';
import MaterialsView from './components/MaterialsView';
import KnowledgeView from './components/KnowledgeView';
import { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.CHAT);

  const renderView = () => {
    switch (currentView) {
      case ViewType.CHAT:
        return <ChatView />;
      case ViewType.SCRIPTS:
        return <ScriptView />;
      case ViewType.MATERIALS:
        return <MaterialsView />;
      case ViewType.KNOWLEDGE:
        return <KnowledgeView />;
      default:
        return <ChatView />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gray-950 text-gray-100 font-sans selection:bg-blue-500/30">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50"></div>
        <div className="relative h-full z-10">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
