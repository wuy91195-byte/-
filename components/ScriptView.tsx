
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const ScriptView: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('专业稳重');
  const [generatedScript, setGeneratedScript] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic || loading) return;
    setLoading(true);
    const result = await geminiService.generateScript(topic, tone);
    setGeneratedScript(result);
    setLoading(false);
  };

  const tones = ['专业稳重', '富有激情', '通俗易懂', '严谨逻辑'];

  return (
    <div className="p-8 h-full overflow-y-auto bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
          <i className="fa-solid fa-file-pen text-blue-500"></i>
          话术生成器
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">话术主题</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例如：向学员介绍足迹图的核心价值"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">选择语气</label>
              <div className="grid grid-cols-2 gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-4 py-2 rounded-lg border transition-all text-sm ${
                      tone === t
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic || loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <i className="fa-solid fa-wand-sparkles"></i>
              )}
              {loading ? '正在构思...' : '立即生成'}
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">生成结果</label>
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 h-[400px] overflow-y-auto">
              {generatedScript ? (
                <div className="prose prose-invert max-w-none">
                  <div className="whitespace-pre-wrap leading-relaxed text-gray-200">
                    {generatedScript}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 italic">
                  <i className="fa-solid fa-robot text-4xl mb-2"></i>
                  <p>在此处显示生成的话术内容</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScriptView;
