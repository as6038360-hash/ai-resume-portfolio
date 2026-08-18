import React, { useState } from 'react';
import { LayoutTemplate, Palette, Type, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import type { ResumeData, TemplateId, FontFamily } from '../../types/resume';
import { ModernExecutive } from '../Templates/ModernExecutive';
import { MinimalistModern } from '../Templates/MinimalistModern';
import { CreativeProfessional } from '../Templates/CreativeProfessional';
import { ClassicATS } from '../Templates/ClassicATS';

interface ResumePreviewProps {
  data: ResumeData;
  onUpdateStyle: (updates: Partial<ResumeData['styleSettings']>) => void;
}

const PALETTES = [
  { name: 'Royal Blue', value: '#2563eb' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Monochrome', value: '#1e293b' }
];

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, onUpdateStyle }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.9);

  const renderTemplate = () => {
    switch (data.styleSettings.templateId) {
      case 'modern-executive':
        return <ModernExecutive data={data} />;
      case 'minimalist-modern':
        return <MinimalistModern data={data} />;
      case 'creative-professional':
        return <CreativeProfessional data={data} />;
      case 'classic-ats':
        return <ClassicATS data={data} />;
      default:
        return <ModernExecutive data={data} />;
    }
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      
      {/* Top Customizer Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 no-print shadow-lg">
        
        {/* Template Selector */}
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-400">Template:</span>
          <select
            value={data.styleSettings.templateId}
            onChange={(e) => onUpdateStyle({ templateId: e.target.value as TemplateId })}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="modern-executive">Modern Executive</option>
            <option value="minimalist-modern">Minimalist Modern</option>
            <option value="creative-professional">Creative Professional</option>
            <option value="classic-ats">Classic ATS (Harvard Standard)</option>
          </select>
        </div>

        {/* Font Family Selector */}
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-400">Font:</span>
          <select
            value={data.styleSettings.fontFamily}
            onChange={(e) => onUpdateStyle({ fontFamily: e.target.value as FontFamily })}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white font-medium focus:outline-none focus:border-indigo-500"
          >
            <option value="Inter">Inter (Sans-Serif)</option>
            <option value="Space Grotesk">Space Grotesk (Modern)</option>
            <option value="Roboto">Roboto (Clean)</option>
            <option value="Playfair Display">Playfair Display (Serif)</option>
            <option value="Merriweather">Merriweather (Classic)</option>
          </select>
        </div>

        {/* Accent Color Palette Swatches */}
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" />
          <div className="flex items-center gap-1.5">
            {PALETTES.map((p) => (
              <button
                key={p.name}
                onClick={() => onUpdateStyle({ primaryColor: p.value })}
                className={`w-5 h-5 rounded-full transition-transform hover:scale-110 border ${
                  data.styleSettings.primaryColor === p.value ? 'ring-2 ring-white scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: p.value }}
                title={p.name}
              />
            ))}
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5 bg-slate-800 rounded-lg p-1 border border-slate-700">
          <button
            onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.1))}
            className="p-1 text-slate-400 hover:text-white"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-slate-300 w-10 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={() => setZoomLevel(prev => Math.min(1.2, prev + 0.1))}
            className="p-1 text-slate-400 hover:text-white"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(0.9)}
            className="p-1 text-slate-400 hover:text-white border-l border-slate-700 ml-0.5"
            title="Reset Zoom"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Live Preview Paper Canvas Container */}
      <div className="flex-1 overflow-auto p-4 flex justify-center bg-slate-950/60 rounded-2xl border border-slate-800/80 shadow-inner">
        <div
          id="resume-preview-container"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
          className="transition-transform duration-150 ease-out"
        >
          {renderTemplate()}
        </div>
      </div>

    </div>
  );
};
