
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: ViewType.CHAT, icon: 'fa-comments', label: '智能问答' },
    { id: ViewType.SCRIPTS, icon: 'fa-file-pen', label: '话术生成' },
    { id: ViewType.MATERIALS, icon: 'fa-folder-open', label: '素材整理' },
    { id: ViewType.KNOWLEDGE, icon: 'fa-book-open', label: '金融百科' },
  ];

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-xl font-bold text-blue-500 flex items-center gap-2">
          <i className="fa-solid fa-chart-line"></i>
          德湃订单流
        </h1>
        <p className="text-xs text-gray-400 mt-1">DP ORDER FLOW ASSISTANT</p>
      </div>

      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5`}></i>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-2 italic text-center">
            "洞察庄家足迹，掌握核心流向"
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
