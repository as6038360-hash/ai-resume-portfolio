import React, { useRef } from 'react';
import { Sparkles, Download, Upload, FileText, BarChart2 } from 'lucide-react';
import type { ResumeData } from '../types/resume';
import { sampleResumes } from '../utils/sampleData';

interface HeaderProps {
  resumeData: ResumeData;
  onUpdateResume: (data: ResumeData) => void;
  atsScore: number;
  onOpenATSScanner: () => void;
  onPrintPDF: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  resumeData,
  onUpdateResume,
  atsScore,
  onOpenATSScanner,
  onPrintPDF
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${resumeData.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_data.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed.personalInfo && parsed.styleSettings) {
            onUpdateResume(parsed);
          } else {
            alert('Invalid resume JSON format.');
          }
        } catch (err) {
          alert('Failed to parse JSON file.');
        }
      };
    }
  };

  const handleLoadSample = (key: string) => {
    if (sampleResumes[key]) {
      onUpdateResume(JSON.parse(JSON.stringify(sampleResumes[key])));
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    if (score >= 60) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 py-3.5 no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold">
            <Sparkles className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-white tracking-tight">AI Resume Pro</h1>
              <span className="text-[10px] uppercase font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full">
                ATS Optimizer
              </span>
            </div>
            <p className="text-xs text-slate-400">Craft job-winning ATS-friendly resumes in minutes</p>
          </div>
        </div>

        {/* Center: Presets & Loaders */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">Presets:</span>
          <button
            onClick={() => handleLoadSample('softwareEngineer')}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700/60"
          >
            Software Engineer
          </button>
          <button
            onClick={() => handleLoadSample('productManager')}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700/60"
          >
            Product Manager
          </button>
        </div>

        {/* Right Actions & ATS Score Pill */}
        <div className="flex items-center gap-2.5">
          {/* ATS Score Indicator */}
          <button
            onClick={onOpenATSScanner}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all hover:scale-105 ${getScoreColor(atsScore)}`}
            title="Click to open ATS Scanner"
          >
            <BarChart2 className="w-4 h-4" />
            <span>ATS Score: {atsScore}%</span>
          </button>

          {/* Import / Export JSON */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800"
            title="Import JSON Data"
          >
            <Upload className="w-4 h-4" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportJSON}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={handleExportJSON}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800"
            title="Export Backup JSON"
          >
            <FileText className="w-4 h-4" />
          </button>

          {/* Download PDF Button */}
          <button
            onClick={onPrintPDF}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-lg text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>

      </div>
    </header>
  );
};
