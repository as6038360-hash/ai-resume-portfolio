import React from 'react';
import { Briefcase, Plus, Trash2, Sparkles } from 'lucide-react';
import type { WorkExperience } from '../../types/resume';

interface WorkExperienceFormProps {
  experiences: WorkExperience[];
  onChange: (experiences: WorkExperience[]) => void;
  onOpenBulletEnhancer: (initialText: string, applyIndex: { expId: string; bulletIdx: number }) => void;
}

export const WorkExperienceForm: React.FC<WorkExperienceFormProps> = ({
  experiences,
  onChange,
  onOpenBulletEnhancer
}) => {
  const handleAddExperience = () => {
    const newExp: WorkExperience = {
      id: 'exp-' + Date.now(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: ['Achieved X metric by implementing Y feature, resulting in Z outcome.']
    };
    onChange([newExp, ...experiences]);
  };

  const handleRemoveExperience = (id: string) => {
    onChange(experiences.filter(e => e.id !== id));
  };

  const handleUpdateExp = (id: string, field: keyof WorkExperience, value: any) => {
    onChange(
      experiences.map(e => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const handleAddBullet = (expId: string) => {
    onChange(
      experiences.map(e => {
        if (e.id === expId) {
          return { ...e, highlights: [...e.highlights, ''] };
        }
        return e;
      })
    );
  };

  const handleUpdateBullet = (expId: string, idx: number, val: string) => {
    onChange(
      experiences.map(e => {
        if (e.id === expId) {
          const newBullets = [...e.highlights];
          newBullets[idx] = val;
          return { ...e, highlights: newBullets };
        }
        return e;
      })
    );
  };

  const handleRemoveBullet = (expId: string, idx: number) => {
    onChange(
      experiences.map(e => {
        if (e.id === expId) {
          return { ...e, highlights: e.highlights.filter((_, i) => i !== idx) };
        }
        return e;
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-violet-400" />
          <span>Work Experience ({experiences.length})</span>
        </h3>
        <button
          onClick={handleAddExperience}
          className="text-xs px-3 py-1.5 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/30 hover:bg-violet-600/30 flex items-center gap-1 font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Position</span>
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp, expIdx) => (
          <div
            key={exp.id}
            className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 space-y-3 relative group"
          >
            <div className="flex items-center justify-between border-b border-slate-700/50 pb-2.5">
              <span className="text-xs font-bold text-slate-300">Position #{expIdx + 1}</span>
              <button
                onClick={() => handleRemoveExperience(exp.id)}
                className="text-slate-400 hover:text-rose-400 p-1 transition-colors"
                title="Delete Experience"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleUpdateExp(exp.id, 'company', e.target.value)}
                  placeholder="e.g. Vortex Cloud Solutions"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Job Title</label>
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) => handleUpdateExp(exp.id, 'position', e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Location</label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => handleUpdateExp(exp.id, 'location', e.target.value)}
                  placeholder="San Francisco, CA (or Remote)"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-slate-400 mb-1">Start Date</label>
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => handleUpdateExp(exp.id, 'startDate', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-slate-400 mb-1">End Date</label>
                  <input
                    type="month"
                    disabled={exp.current}
                    value={exp.endDate}
                    onChange={(e) => handleUpdateExp(exp.id, 'endDate', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white disabled:opacity-40 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id={`current-${exp.id}`}
                checked={exp.current}
                onChange={(e) => handleUpdateExp(exp.id, 'current', e.target.checked)}
                className="rounded border-slate-700 bg-slate-800 text-violet-600 focus:ring-0"
              />
              <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-300">
                I currently work here
              </label>
            </div>

            {/* Bullet Points */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-300">Key Accomplishments & Responsibilities</label>
                <button
                  type="button"
                  onClick={() => handleAddBullet(exp.id)}
                  className="text-[11px] text-violet-400 hover:text-violet-300 font-medium flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Bullet
                </button>
              </div>

              {exp.highlights.map((bullet, bulletIdx) => (
                <div key={bulletIdx} className="flex items-start gap-2">
                  <span className="text-xs font-mono text-slate-500 pt-2">{bulletIdx + 1}.</span>
                  <div className="flex-1 relative">
                    <textarea
                      rows={2}
                      value={bullet}
                      onChange={(e) => handleUpdateBullet(exp.id, bulletIdx, e.target.value)}
                      placeholder="Described your impact using action verbs & metrics..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={() => onOpenBulletEnhancer(bullet, { expId: exp.id, bulletIdx })}
                      className="absolute right-2 bottom-2 text-[10px] font-semibold text-violet-300 bg-violet-600/30 hover:bg-violet-600/50 border border-violet-500/40 px-2 py-0.5 rounded flex items-center gap-1"
                      title="AI STAR Bullet Enhancer"
                    >
                      <Sparkles className="w-3 h-3 text-violet-400" />
                      <span>AI Enhance</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveBullet(exp.id, bulletIdx)}
                    className="p-1 text-slate-500 hover:text-rose-400 pt-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
