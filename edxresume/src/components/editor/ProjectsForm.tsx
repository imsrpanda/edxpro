import React from 'react';
import { ProjectItem } from '../../types/resume';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';

interface ProjectsFormProps {
  projects: ProjectItem[];
  onChange: (updated: ProjectItem[]) => void;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({ projects, onChange }) => {
  const handleAdd = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: '',
      subtitle: '',
      liveUrl: '',
      githubUrl: '',
      techStack: [],
      bullets: ['']
    };
    onChange([...projects, newItem]);
  };

  const handleUpdate = (index: number, field: keyof ProjectItem, value: any) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  const handleBulletChange = (projIndex: number, bulletIndex: number, text: string) => {
    const updated = [...projects];
    const newBullets = [...updated[projIndex].bullets];
    newBullets[bulletIndex] = text;
    updated[projIndex].bullets = newBullets;
    onChange(updated);
  };

  const handleAddBullet = (projIndex: number) => {
    const updated = [...projects];
    updated[projIndex].bullets = [...updated[projIndex].bullets, ''];
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Featured Projects ({projects.length})</h3>
        </div>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Project
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((proj, idx) => (
          <div key={proj.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-blue-400 font-bold px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/40">
                Project #{idx + 1}
              </span>
              <button
                onClick={() => handleRemove(idx)}
                className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold block">Project Title *</label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => handleUpdate(idx, 'title', e.target.value)}
                  placeholder="e.g. HyperQueue, AI Copilot, DevStudio"
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold block">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={proj.subtitle || ''}
                  onChange={(e) => handleUpdate(idx, 'subtitle', e.target.value)}
                  placeholder="e.g. High-throughput distributed message broker"
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold block">Live Demo / App URL</label>
                <input
                  type="url"
                  value={proj.liveUrl || ''}
                  onChange={(e) => handleUpdate(idx, 'liveUrl', e.target.value)}
                  placeholder="https://example.com"
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold block">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={proj.techStack.join(', ')}
                  onChange={(e) => handleUpdate(idx, 'techStack', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                  placeholder="e.g. React, TypeScript, Vite, Go, Docker"
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                />
              </div>
            </div>

            {/* Bullets */}
            <div className="space-y-1.5 pt-1 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-400 uppercase font-mono">Bullet Highlights</label>
                <button
                  onClick={() => handleAddBullet(idx)}
                  className="text-[10px] text-blue-400 hover:text-blue-300 font-bold"
                >
                  + Add Bullet
                </button>
              </div>
              {proj.bullets.map((b, bIdx) => (
                <input
                  key={bIdx}
                  type="text"
                  value={b}
                  onChange={(e) => handleBulletChange(idx, bIdx, e.target.value)}
                  placeholder="Describe your architectural win, metric impact, or technical accomplishment..."
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-blue-500"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
