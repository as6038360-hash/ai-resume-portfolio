import React from 'react';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';
import type { Project } from '../../types/resume';

interface ProjectsFormProps {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({
  projects,
  onChange
}) => {
  const handleAdd = () => {
    const newProj: Project = {
      id: 'proj-' + Date.now(),
      name: '',
      description: '',
      technologies: [],
      link: '',
      highlights: ['Built key feature resulting in 50% performance improvement.']
    };
    onChange([...projects, newProj]);
  };

  const handleRemove = (id: string) => {
    onChange(projects.filter(p => p.id !== id));
  };

  const handleUpdate = (id: string, field: keyof Project, value: any) => {
    onChange(
      projects.map(p => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-amber-400" />
          <span>Key Projects ({projects.length})</span>
        </h3>
        <button
          onClick={handleAdd}
          className="text-xs px-3 py-1.5 rounded-lg bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600/30 flex items-center gap-1 font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((proj, idx) => (
          <div key={proj.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-700/50 pb-2">
              <span className="text-xs font-bold text-slate-300">Project #{idx + 1}</span>
              <button
                onClick={() => handleRemove(proj.id)}
                className="text-slate-400 hover:text-rose-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Project Name</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => handleUpdate(proj.id, 'name', e.target.value)}
                  placeholder="e.g. DevFlow IDE"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Project URL / Repository</label>
                <input
                  type="text"
                  value={proj.link || ''}
                  onChange={(e) => handleUpdate(proj.id, 'link', e.target.value)}
                  placeholder="https://github.com/username/project"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Description & Impact</label>
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) => handleUpdate(proj.id, 'description', e.target.value)}
                placeholder="Brief summary of what the project does and key technologies utilized..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
