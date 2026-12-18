import React from 'react';
import { ExperienceItem } from '../../types/resume';
import { Briefcase, Plus, Trash2, ChevronUp, ChevronDown, Check } from 'lucide-react';

interface ExperienceFormProps {
  experiences: ExperienceItem[];
  onChange: (updated: ExperienceItem[]) => void;
}

export const ExperienceForm: React.FC<ExperienceFormProps> = ({ experiences, onChange }) => {
  const handleAdd = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      bullets: ['']
    };
    onChange([newItem, ...experiences]);
  };

  const handleUpdate = (index: number, field: keyof ExperienceItem, value: any) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    onChange(experiences.filter((_, i) => i !== index));
  };

  const handleBulletChange = (expIndex: number, bulletIndex: number, text: string) => {
    const updated = [...experiences];
    const newBullets = [...updated[expIndex].bullets];
    newBullets[bulletIndex] = text;
    updated[expIndex].bullets = newBullets;
    onChange(updated);
  };

  const handleAddBullet = (expIndex: number) => {
    const updated = [...experiences];
    updated[expIndex].bullets = [...updated[expIndex].bullets, ''];
    onChange(updated);
  };

  const handleRemoveBullet = (expIndex: number, bulletIndex: number) => {
    const updated = [...experiences];
    updated[expIndex].bullets = updated[expIndex].bullets.filter((_, i) => i !== bulletIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Work Experience ({experiences.length})</h3>
        </div>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Role
        </button>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl">
          No experience records added yet. Click &quot;Add Role&quot; above to add your employment history.
        </div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-blue-400 font-bold px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/40">
                  Role #{idx + 1}
                </span>
                <button
                  onClick={() => handleRemove(idx)}
                  className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                  title="Delete Experience"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Role Title */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Job Title / Role *</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => handleUpdate(idx, 'role', e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Company Name */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Company Name *</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleUpdate(idx, 'company', e.target.value)}
                    placeholder="e.g. Stripe, Google, Acme Corp"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Location</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => handleUpdate(idx, 'location', e.target.value)}
                    placeholder="e.g. San Francisco, CA (Remote)"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Dates */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Dates (Start &ndash; End)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => handleUpdate(idx, 'startDate', e.target.value)}
                      placeholder="e.g. 2021"
                      className="w-1/2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                    />
                    <span className="text-slate-500">&ndash;</span>
                    {exp.isCurrent ? (
                      <span className="w-1/2 px-3 py-1.5 rounded-xl bg-blue-950/60 border border-blue-800 text-blue-300 font-bold text-center text-[11px]">
                        Present
                      </span>
                    ) : (
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={(e) => handleUpdate(idx, 'endDate', e.target.value)}
                        placeholder="e.g. 2024"
                        className="w-1/2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                      />
                    )}
                  </div>
                  <label className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.isCurrent}
                      onChange={(e) => handleUpdate(idx, 'isCurrent', e.target.checked)}
                      className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-0 bg-slate-950 border-slate-800"
                    />
                    Currently work here
                  </label>
                </div>
              </div>

              {/* Bullet Points */}
              <div className="space-y-2 pt-1 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-slate-300 uppercase font-mono">
                    Key Achievements &amp; Responsibilities
                  </label>
                  <button
                    onClick={() => handleAddBullet(idx)}
                    className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Bullet
                  </button>
                </div>
                <div className="space-y-1.5">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => handleBulletChange(idx, bIdx, e.target.value)}
                        placeholder="e.g. Architected microservices serving 10M+ users with 99.99% uptime..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
                      />
                      {exp.bullets.length > 1 && (
                        <button
                          onClick={() => handleRemoveBullet(idx, bIdx)}
                          className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
