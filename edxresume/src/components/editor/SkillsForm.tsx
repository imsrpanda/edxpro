import React, { useState } from 'react';
import { SkillCategory } from '../../types/resume';
import { Code2, Plus, Trash2, X } from 'lucide-react';

interface SkillsFormProps {
  categories: SkillCategory[];
  onChange: (updated: SkillCategory[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ categories, onChange }) => {
  const [newSkillText, setNewSkillText] = useState<Record<string, string>>({});

  const handleAddCategory = () => {
    const newCat: SkillCategory = {
      id: `cat-${Date.now()}`,
      name: 'New Skill Category',
      skills: []
    };
    onChange([...categories, newCat]);
  };

  const handleUpdateCategoryName = (catId: string, name: string) => {
    onChange(categories.map(c => c.id === catId ? { ...c, name } : c));
  };

  const handleRemoveCategory = (catId: string) => {
    onChange(categories.filter(c => c.id !== catId));
  };

  const handleAddSkill = (catId: string) => {
    const text = newSkillText[catId]?.trim();
    if (!text) return;

    onChange(categories.map(c => {
      if (c.id === catId) {
        return {
          ...c,
          skills: [...c.skills, text]
        };
      }
      return c;
    }));

    setNewSkillText(prev => ({ ...prev, [catId]: '' }));
  };

  const handleRemoveSkill = (catId: string, skillIndex: number) => {
    onChange(categories.map(c => {
      if (c.id === catId) {
        return {
          ...c,
          skills: c.skills.filter((_, i) => i !== skillIndex)
        };
      }
      return c;
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Skills &amp; Technical Capabilities</h3>
        </div>
        <button
          onClick={handleAddCategory}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Category
        </button>
      </div>

      <div className="space-y-4">
        {categories.map((cat) => (
          <div key={cat.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={cat.name}
                onChange={(e) => handleUpdateCategoryName(cat.id, e.target.value)}
                placeholder="Category Name (e.g. Languages, Cloud, Frameworks)"
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-bold text-xs focus:outline-none focus:border-blue-500 flex-1"
              />
              <button
                onClick={() => handleRemoveCategory(cat.id)}
                className="text-slate-500 hover:text-rose-400 p-1.5 cursor-pointer"
                title="Remove Category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Chips list */}
            <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 rounded-xl bg-slate-950 border border-slate-800/80">
              {cat.skills.length === 0 ? (
                <span className="text-[11px] text-slate-500 italic p-1">No skills added yet in this group.</span>
              ) : (
                cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-blue-950/70 border border-blue-800 text-blue-300 shadow-sm"
                  >
                    <span>{skill}</span>
                    <button
                      onClick={() => handleRemoveSkill(cat.id, sIdx)}
                      className="hover:text-white p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* Add Skill Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newSkillText[cat.id] || ''}
                onChange={(e) => setNewSkillText({ ...newSkillText, [cat.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(cat.id);
                  }
                }}
                placeholder="Type skill & press Enter (e.g. TypeScript, React, Docker)..."
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 flex-1 font-mono"
              />
              <button
                onClick={() => handleAddSkill(cat.id)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
