import React from 'react';
import { BarChart2, Sparkles, Target, Zap } from 'lucide-react';
import type { ATSAnalysis } from '../types/resume';

interface ATSBarProps {
  analysis: ATSAnalysis;
  onOpenATSScanner: () => void;
  onOpenAISummary: () => void;
  onOpenAISkills: () => void;
}

export const ATSBar: React.FC<ATSBarProps> = ({
  analysis,
  onOpenATSScanner,
  onOpenAISummary,
  onOpenAISkills
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 60) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 no-print shadow-xl">
      
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-indigo-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">Live ATS Resume Auditor</h2>
        </div>
        <button
          onClick={onOpenATSScanner}
          className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20"
        >
          <Target className="w-3 h-3" />
          <span>Job Matcher</span>
        </button>
      </div>

      {/* Score Meter */}
      <div className={`p-3.5 rounded-xl border flex items-center justify-between ${getScoreColor(analysis.overallScore)}`}>
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-300">ATS Pass Rate</span>
          <p className="text-xs text-slate-400 mt-0.5">
            {analysis.overallScore >= 80 ? 'Excellent! Highly parseable by ATS.' : analysis.overallScore >= 60 ? 'Good, but needs metric enhancements.' : 'Needs optimization for ATS filters.'}
          </p>
        </div>
        <span className="text-3xl font-extrabold tracking-tight">{analysis.overallScore}%</span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-800/60 border border-slate-700/60 p-2.5 rounded-xl space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-semibold">Action Verbs</span>
          <p className="font-bold text-slate-200">{analysis.actionVerbScore}/15 pts</p>
        </div>
        <div className="bg-slate-800/60 border border-slate-700/60 p-2.5 rounded-xl space-y-1">
          <span className="text-slate-400 text-[10px] uppercase font-semibold">Quantified Metrics</span>
          <p className="font-bold text-slate-200">{analysis.metricsScore}/20 pts</p>
        </div>
      </div>

      {/* Quick AI Action Accelerators */}
      <div className="space-y-2 pt-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">AI Quick Enhancers</span>
        <button
          onClick={onOpenAISummary}
          className="w-full py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generate AI Summary</span>
        </button>
        <button
          onClick={onOpenAISkills}
          className="w-full py-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Auto-Recommend Skills</span>
        </button>
      </div>

    </div>
  );
};
