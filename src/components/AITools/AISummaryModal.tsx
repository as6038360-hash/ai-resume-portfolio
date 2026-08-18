import React, { useState } from 'react';
// @ts-ignore
import { Sparkles, X, Check, Copy, Wand2 } from 'lucide-react';
import { generateAISummaries } from '../../utils/aiGenerator';
import type { AISummaryOption } from '../../utils/aiGenerator';

interface AISummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  skills: string[];
  onApplySummary: (summaryText: string) => void;
}

export const AISummaryModal: React.FC<AISummaryModalProps> = ({
  isOpen,
  onClose,
  jobTitle,
  skills,
  onApplySummary
}) => {
  const [targetTitle, setTargetTitle] = useState(jobTitle || 'Software Engineer');
  const [experienceLevel, setExperienceLevel] = useState('5+');
  const [options, setOptions] = useState<AISummaryOption[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const generated = generateAISummaries(targetTitle, skills, experienceLevel);
      setOptions(generated);
      setIsGenerating(false);
    }, 400);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI Executive Summary Writer</h2>
              <p className="text-xs text-slate-400">Generates high-converting summaries tailored to target position</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Job Title</label>
              <input
                type="text"
                value={targetTitle}
                onChange={(e) => setTargetTitle(e.target.value)}
                placeholder="e.g. Senior Full Stack Engineer"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Years of Experience</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="1-2">Entry Level (1-2 Years)</option>
                <option value="3-5">Mid-Level (3-5 Years)</option>
                <option value="5+">Senior (5+ Years)</option>
                <option value="8+">Executive / Lead (8+ Years)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20"
          >
            <Wand2 className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'AI Crafting Summaries...' : 'Generate 3 AI Summary Options'}</span>
          </button>

          {/* Results List */}
          {options.length > 0 && (
            <div className="space-y-3.5 pt-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Generated Options</h3>
              {options.map((opt) => (
                <div
                  key={opt.id}
                  className="bg-slate-800/60 border border-slate-700/80 rounded-xl p-4 space-y-3 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {opt.tone} Tone
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(opt.id, opt.text)}
                        className="text-xs px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center gap-1.5"
                      >
                        {copiedId === opt.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === opt.id ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        onClick={() => {
                          onApplySummary(opt.text);
                          onClose();
                        }}
                        className="text-xs px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Use This</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{opt.text}</p>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
