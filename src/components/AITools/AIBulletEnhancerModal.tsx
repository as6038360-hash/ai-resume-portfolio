import React, { useState } from 'react';
import { Sparkles, X, Wand2, ArrowRight } from 'lucide-react';
import { enhanceBulletWithAI } from '../../utils/aiGenerator';
import type { AIBulletOption } from '../../utils/aiGenerator';

interface AIBulletEnhancerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialText: string;
  jobTitle: string;
  onApplyBullet: (enhancedText: string) => void;
}

export const AIBulletEnhancerModal: React.FC<AIBulletEnhancerModalProps> = ({
  isOpen,
  onClose,
  initialText,
  jobTitle,
  onApplyBullet
}) => {
  const [inputText, setInputText] = useState(initialText || '');
  const [options, setOptions] = useState<AIBulletOption[]>([]);
  const [isEnhancing, setIsEnhancing] = useState(false);

  if (!isOpen) return null;

  const handleEnhance = () => {
    setIsEnhancing(true);
    setTimeout(() => {
      const results = enhanceBulletWithAI(inputText, jobTitle);
      setOptions(results);
      setIsEnhancing(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI STAR Bullet Point Optimizer</h2>
              <p className="text-xs text-slate-400">Transforms basic task descriptions into high-impact accomplishments with metrics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Original Task or Draft Bullet</label>
            <textarea
              rows={2}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Responsible for writing SQL database queries and fixing bugs."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
          </div>

          <button
            onClick={handleEnhance}
            disabled={isEnhancing || !inputText.trim()}
            className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-violet-600/20"
          >
            <Wand2 className={`w-4 h-4 ${isEnhancing ? 'animate-spin' : ''}`} />
            <span>{isEnhancing ? 'Enhancing with STAR framework...' : 'Enhance with Action Verbs & Metrics'}</span>
          </button>

          {/* Results */}
          {options.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI High-Impact Variations</h3>
              {options.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-800/60 border border-slate-700/80 rounded-xl p-4 space-y-2.5 hover:border-violet-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
                        Verb: {item.actionVerbUsed}
                      </span>
                      <span className="text-[11px] font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded">
                        Metrics: {item.impactMetricsAdded}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        onApplyBullet(item.enhancedText);
                        onClose();
                      }}
                      className="text-xs px-3 py-1 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded flex items-center gap-1"
                    >
                      <span>Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-medium">{item.enhancedText}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
