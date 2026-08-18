import React, { useState } from 'react';
import { Cpu, Plus, Trash2, X, Sparkles } from 'lucide-react';
import type { SkillCategory } from '../../types/resume';

interface SkillsFormProps {
  skillCategories: SkillCategory[];
  onChange: (categories: SkillCategory[]) => void;
  onOpenAISkillModal: () => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({
  skillCategories,
  onChange,
  onOpenAISkillModal
}) => {
  const [newSkillInput, setNewSkillInput] = useState<Record<string, string>>({});

  const handleAddCategory = () => {
    const newCat: SkillCategory = {
      id: 'cat-' + Date.now(),
      categoryName: 'New Category',
      skills: []
    };
    onChange([...skillCategories, newCat]);
  };

  const handleRemoveCategory = (id: string) => {
    onChange(skillCategories.filter(c => c.id !== id));
  };

  const handleUpdateCatName = (id: string, name: string) => {
    onChange(skillCategories.map(c => (c.id === id ? { ...c, categoryName: name } : c)));
  };

  const handleAddSkillTag = (catId: string) => {
    const text = (newSkillInput[catId] || '').trim();
    if (!text) return;

    onChange(
      skillCategories.map(c => {
        if (c.id === catId && !c.skills.includes(text)) {
          return { ...c, skills: [...c.skills, text] };
        }
        return c;
      })
    );
    setNewSkillInput({ ...newSkillInput, [catId]: '' });
  };

  const handleRemoveSkillTag = (catId: string, skill: string) => {
    onChange(
      skillCategories.map(c => {
        if (c.id === catId) {
          return { ...c, skills: c.skills.filter(s => s !== skill) };
        }
        return c;
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>Skills & Technical Competencies</span>
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAISkillModal}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 flex items-center gap-1 font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Recommender</span>
          </button>
          <button
            onClick={handleAddCategory}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 flex items-center gap-1 font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Category</span>
          </button>
        </div>
      </div>

      <div className="space-y-3.5">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={cat.categoryName}
                onChange={(e) => handleUpdateCatName(cat.id, e.target.value)}
                placeholder="Category Name (e.g. Frontend & Tools)"
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-xs font-semibold text-white focus:outline-none focus:border-cyan-500 flex-1"
              />
              <button
                onClick={() => handleRemoveCategory(cat.id)}
                className="text-slate-400 hover:text-rose-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkillTag(cat.id, skill)}
                    className="text-slate-400 hover:text-rose-400"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Add Skill Input */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newSkillInput[cat.id] || ''}
                onChange={(e) => setNewSkillInput({ ...newSkillInput, [cat.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkillTag(cat.id);
                  }
                }}
                placeholder="Type skill & press Enter..."
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 flex-1"
              />
              <button
                type="button"
                onClick={() => handleAddSkillTag(cat.id)}
                className="px-3 py-1 bg-cyan-600/30 hover:bg-cyan-600/40 text-cyan-300 text-xs font-semibold rounded-lg border border-cyan-500/30"
              >
                Add Tag
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
