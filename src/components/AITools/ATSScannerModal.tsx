import React, { useState } from 'react';
import { Target, X, CheckCircle2, AlertTriangle, XCircle, Sparkles, PlusCircle } from 'lucide-react';
import type { ResumeData, ATSAnalysis } from '../../types/resume';

interface ATSScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  atsAnalysis: ATSAnalysis;
  onUpdateJobDescription: (jdText: string) => void;
  onAddMissingSkill: (skillName: string) => void;
}

export const ATSScannerModal: React.FC<ATSScannerModalProps> = ({
  isOpen,
  onClose,
  resumeData,
  atsAnalysis,
  onUpdateJobDescription,
  onAddMissingSkill
}) => {
  const [jdInput, setJdInput] = useState(resumeData.targetJobDescription || '');

  if (!isOpen) return null;

  const handleScan = () => {
    onUpdateJobDescription(jdInput);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 60) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Target Job Description & ATS Keyword Matcher</h2>
              <p className="text-xs text-slate-400">Scan job postings to extract missing keywords and optimize ATS pass rate</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Input Job Description */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">Paste Target Job Description (JD)</label>
            <textarea
              rows={4}
              value={jdInput}
              onChange={(e) => setJdInput(e.target.value)}
              placeholder="Paste the full job posting here (responsibilities, required skills, tools, qualifications)..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={handleScan}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md shadow-emerald-600/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Run Real-Time ATS Keyword Analysis</span>
            </button>
          </div>

          {/* ATS Score Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className={`p-4 rounded-xl border flex flex-col items-center justify-center ${getScoreColor(atsAnalysis.overallScore)}`}>
              <span className="text-3xl font-extrabold">{atsAnalysis.overallScore}%</span>
              <span className="text-[11px] font-semibold uppercase mt-1">Overall Score</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/70 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-slate-200">{atsAnalysis.wordCount}</span>
              <span className="text-[11px] text-slate-400 uppercase mt-1">Total Word Count</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/70 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-indigo-400">{atsAnalysis.actionVerbScore}/15</span>
              <span className="text-[11px] text-slate-400 uppercase mt-1">Action Verbs</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/70 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-violet-400">{atsAnalysis.metricsScore}/20</span>
              <span className="text-[11px] text-slate-400 uppercase mt-1">Quantified Metrics</span>
            </div>
          </div>

          {/* Keywords Match Breakdown */}
          {atsAnalysis.missingKeywords.length > 0 && (
            <div className="space-y-3 bg-rose-500/5 border border-rose-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs uppercase tracking-wider">
                <XCircle className="w-4 h-4" />
                <span>Missing Keywords Found in Job Posting ({atsAnalysis.missingKeywords.length})</span>
              </div>
              <p className="text-xs text-slate-400">Click "+ Skill" to automatically add missing keywords to your skills section!</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {atsAnalysis.missingKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => onAddMissingSkill(kw)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-medium transition-colors"
                  >
                    <span>{kw}</span>
                    <PlusCircle className="w-3.5 h-3.5 text-rose-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {atsAnalysis.matchedKeywords.length > 0 && (
            <div className="space-y-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Matched Job Keywords Found in Resume ({atsAnalysis.matchedKeywords.length})</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {atsAnalysis.matchedKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actionable Suggestions */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">ATS Optimization Audit Checklist</h3>
            <div className="space-y-2">
              {atsAnalysis.suggestions.map((sug, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 text-xs"
                >
                  {sug.type === 'good' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                  {sug.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
                  {sug.type === 'critical' && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                  
                  <div className="flex-1">
                    <p className="text-slate-200">{sug.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
