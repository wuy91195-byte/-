
import React, { useState } from 'react';
import { KnowledgeItem, KnowledgeCategory } from '../types';

const categories: KnowledgeCategory[] = [
  { id: 'faq', label: '订单流FAQ', icon: 'fa-circle-question' },
  { id: 'scripts', label: '课程话术库', icon: 'fa-microphone-lines' },
  { id: 'finance', label: '金融百科', icon: 'fa-graduation-cap' },
];

const knowledgeData: KnowledgeItem[] = [
  // --- 订单流FAQ ---
  {
    id: 'q1',
    category: 'faq',
    title: '什么是控制点 (POC) 以及它的实战意义？',
    content: 'POC (Point of Control) 是在选定的成交量分布周期内，成交量最为密集的价格水平。它代表了市场参与者最认可的“价值中心”。实战中，价格回归POC通常意味着寻找平衡，而POC的显著位移则预示着新趋势的启动。',
    tags: ['成交量分布', '核心术语'],
  },
  {
    id: 'q2',
    category: 'faq',
    title: '如何通过Delta识别假突破？',
    content: '当价格创出新高但累积Delta (Cumulative Delta) 却未能同步创新高，甚至出现负值增长时，这被称为“Delta背离”。这通常意味着高位缺乏主动买盘跟进，或是存在大量隐藏的被动限价卖单（吸收），是假突破的强烈信号。',
    tags: ['Delta', '背离', '实战技巧'],
  },
  {
    id: 'q3',
    category: 'faq',
    title: '什么是“堆叠失衡” (Stacked Imbalance)？',
    content: '当连续3个或更多价位出现买入或卖出失衡（主动买卖比率超过400%）时，称为堆叠失衡。这代表了机构投资者的强力入场，该区域在未来往往会起到极强的支撑或压力作用。',
    tags: ['失衡区', '机构脚印'],
  },

  // --- 话术库 ---
  {
    id: 's1',
    category: 'scripts',
    title: '针对“小白客户”的破冰话术',
    content: '“老师您好，很多新手看盘只看价格线，那就像隔着毛玻璃看世界。德湃订单流带你看的是K线内部的真实成交。通过我们的足迹图，你能一眼看到庄家在哪个价位买了多少，卖了多少。不再被动跟风，而是看清资金流向再出手。”',
    tags: ['销售', '破冰', '入门'],
  },
  {
    id: 's2',
    category: 'scripts',
    title: '产品介绍：为什么选择德湃？',
    content: '“德湃订单流不仅仅是一个工具，它是一套完整的二级市场博弈逻辑。我们通过毫秒级的L2数据还原真实的买卖博弈，解决传统技术指标（如MACD、KDJ）滞后的痛点。在德湃，我们不做预测，我们只做资金足迹的追踪者。”',
    tags: ['产品价值', '核心话术'],
  },
  {
    id: 's3',
    category: 'scripts',
    title: '成交环节：风险提示与合规引导',
    content: '“在开启订单流训练营之前，我们需要明确：任何交易都伴随风险。德湃提供的是数据透视能力，但纪律和仓位管理依然是您的生命线。请务必在模拟环境下熟悉足迹图特征后再进行实盘操作，理财千万条，安全第一条。”',
    tags: ['风险提示', '合规', '收单'],
  },

  // --- 金融百科 ---
  {
    id: 'f1',
    category: 'finance',
    title: '二级市场流动性 (Liquidity) 解释',
    content: '流动性是指在不引起价格剧烈波动的情况下，资产能迅速兑现的能力。在订单流中，流动性由限价单（挂单）提供。高流动性意味着滑点小，机构进场更容易被“吸收”而不留痕迹；低流动性则会导致价格剧烈跳空。',
    tags: ['基础知识', '流动性'],
  },
  {
    id: 'f2',
    category: 'finance',
    title: '杠杆 (Leverage) 与保证金制度',
    content: '杠杆是利用小额资金控制大额资产的手段。它在放大收益的同时，也等比例放大了风险。在德湃课程中，我们强调即使掌握了订单流，也要严格控制杠杆倍数，避免因波动导致强制平仓。',
    tags: ['风险管理', '杠杆'],
  },
  {
    id: 'f3',
    category: 'finance',
    title: '滑点 (Slippage) 的成因',
    content: '滑点是指预期成交价与实际成交价之间的差额。常发生在市场剧烈波动或流动性匮乏时。通过观察订单流深度（DOM），交易者可以预判潜在滑点，选择更优的挂单位置。',
    tags: ['交易成本', '术语'],
  }
];

const KnowledgeView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = knowledgeData.filter(item => 
    item.category === activeTab &&
    (item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     item.content.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* 头部搜索与导航 */}
      <div className="p-8 border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <i className="fa-solid fa-database text-blue-500"></i>
              德湃知识大脑
            </h2>
            <p className="text-gray-400 text-sm mt-1 text-nowrap">DP Order Flow Knowledge Engine</p>
          </div>
          
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索问题、话术或术语..."
              className="w-full bg-gray-800 border border-gray-700 rounded-full py-2.5 px-5 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"></i>
          </div>
        </div>

        {/* 分类切换 */}
        <div className="max-w-5xl mx-auto mt-8 flex gap-4 border-b border-gray-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`pb-4 px-4 flex items-center gap-2 font-medium transition-all relative ${
                activeTab === cat.id ? 'text-blue-500' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <i className={`fa-solid ${cat.icon}`}></i>
              {cat.label}
              {activeTab === cat.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full animate-in fade-in slide-in-from-bottom-1"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 内容展示区 */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800 hover:border-blue-500/30 transition-all group flex flex-col"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-gray-100 mb-3 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <div className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {item.content}
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
                  <button 
                    onClick={() => navigator.clipboard.writeText(item.content)}
                    className="text-xs text-gray-500 hover:text-blue-400 flex items-center gap-1 transition-colors"
                  >
                    <i className="fa-regular fa-copy"></i>
                    复制内容
                  </button>
                  <span className="text-[10px] text-gray-600">ID: {item.id}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-600">
              <i className="fa-solid fa-box-open text-6xl mb-4 opacity-20"></i>
              <p className="text-lg">未找到匹配的内容，换个关键词试试？</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeView;
