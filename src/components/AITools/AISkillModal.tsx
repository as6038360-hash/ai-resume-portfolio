import React, { useState } from 'react';
import { Sparkles, X, Plus, Check } from 'lucide-react';
import { getSuggestedSkills } from '../../utils/aiGenerator';

interface AISkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  existingSkills: string[];
  onAddSkills: (categoryName: string, skills: string[]) => void;
}

export const AISkillModal: React.FC<AISkillModalProps> = ({
  isOpen,
  onClose,
  jobTitle,
  existingSkills,
  onAddSkills
}) => {
  const [queryTitle, setQueryTitle] = useState(jobTitle || 'Software Engineer');
  const [selectedSkills, setSelectedSkills] = useState<Record<string, string[]>>({});

  if (!isOpen) return null;

  const skillGroups = getSuggestedSkills(queryTitle);

  const toggleSkill = (category: string, skill: string) => {
    setSelectedSkills(prev => {
      const currentCatSkills = prev[category] || [];
      const exists = currentCatSkills.includes(skill);
      const updated = exists
        ? currentCatSkills.filter(s => s !== skill)
        : [...currentCatSkills, skill];

      return { ...prev, [category]: updated };
    });
  };

  const handleApplySelected = () => {
    Object.entries(selectedSkills).forEach(([catName, skillsArr]) => {
      if (skillsArr.length > 0) {
        onAddSkills(catName, skillsArr);
      }
    });
    onClose();
  };

  const totalSelectedCount = Object.values(selectedSkills).reduce((acc, arr) => acc + arr.length, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI Skill Recommender</h2>
              <p className="text-xs text-slate-400">Discover top industry skills tailored to your target job title</p>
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
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Industry or Job Title</label>
            <input
              type="text"
              value={queryTitle}
              onChange={(e) => setQueryTitle(e.target.value)}
              placeholder="e.g. Frontend Developer, Product Manager, Data Analyst..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-4">
            {skillGroups.map((group) => (
              <div key={group.category} className="space-y-2">
                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isAlreadyAdded = existingSkills.includes(skill);
                    const isSelected = (selectedSkills[group.category] || []).includes(skill);

                    return (
                      <button
                        key={skill}
                        disabled={isAlreadyAdded}
                        onClick={() => toggleSkill(group.category, skill)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                          isAlreadyAdded
                            ? 'bg-slate-800/40 text-slate-500 cursor-not-allowed border border-slate-800'
                            : isSelected
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                        }`}
                      >
                        {isAlreadyAdded ? (
                          <><span>{skill}</span><span className="text-[10px] opacity-60">(Added)</span></>
                        ) : isSelected ? (
                          <><Check className="w-3.5 h-3.5" /><span>{skill}</span></>
                        ) : (
                          <><Plus className="w-3.5 h-3.5 text-slate-400" /><span>{skill}</span></>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleApplySelected}
            disabled={totalSelectedCount === 0}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20"
          >
            <Check className="w-4 h-4" />
            <span>Add Selected Skills ({totalSelectedCount}) to Resume</span>
          </button>

        </div>

      </div>
    </div>
  );
};
