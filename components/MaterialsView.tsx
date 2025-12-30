
import React, { useState } from 'react';
import { OrderFlowMaterial } from '../types';

const MaterialsView: React.FC = () => {
  const [materials, setMaterials] = useState<OrderFlowMaterial[]>([
    {
      id: '1',
      title: '关于"不平衡"的市场文案',
      category: '营销文案',
      content: '【德湃订单流】市场不平衡不仅仅是数字，更是庄家的进攻哨音。当对角比率突破400%，机会便在瞬间显现...',
      date: '2023-10-24',
    },
    {
      id: '2',
      title: '足迹图快速入门大纲',
      category: '教学大纲',
      content: '1. 理解买卖盘数据源\n2. 识别关键吸收区\n3. Delta背离的应用场景...',
      date: '2023-10-22',
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = () => {
    if (!newTitle || !newContent) return;
    const item: OrderFlowMaterial = {
      id: Date.now().toString(),
      title: newTitle,
      category: '随手记',
      content: newContent,
      date: new Date().toISOString().split('T')[0],
    };
    setMaterials([item, ...materials]);
    setNewTitle('');
    setNewContent('');
    setShowAdd(false);
  };

  return (
    <div className="p-8 h-full overflow-y-auto bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <i className="fa-solid fa-folder-open text-blue-500"></i>
            素材库
          </h2>
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <i className={`fa-solid ${showAdd ? 'fa-xmark' : 'fa-plus'}`}></i>
            {showAdd ? '取消' : '添加素材'}
          </button>
        </div>

        {showAdd && (
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl mb-8 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="素材标题"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="在这里粘贴或输入素材内容..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white h-32 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={handleAdd}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold"
            >
              保存素材
            </button>
          </div>
        )}

        <div className="space-y-4">
          {materials.map((m) => (
            <div key={m.id} className="bg-gray-800 border border-gray-700 p-6 rounded-xl hover:bg-gray-800/80 transition-all">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded mr-2">
                    {m.category}
                  </span>
                  <h3 className="text-lg font-bold text-white inline-block">{m.title}</h3>
                </div>
                <span className="text-xs text-gray-500">{m.date}</span>
              </div>
              <p className="text-gray-400 text-sm whitespace-pre-wrap line-clamp-3">
                {m.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Added missing default export
export default MaterialsView;
