import React from 'react';
import { EducationItem } from '../../types/resume';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

interface EducationFormProps {
  educations: EducationItem[];
  onChange: (updated: EducationItem[]) => void;
}

export const EducationForm: React.FC<EducationFormProps> = ({ educations, onChange }) => {
  const handleAdd = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      honors: ''
    };
    onChange([...educations, newItem]);
  };

  const handleUpdate = (index: number, field: keyof EducationItem, value: any) => {
    const updated = [...educations];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    onChange(educations.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Education &amp; Academic Degrees ({educations.length})</h3>
        </div>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Degree
        </button>
      </div>

      {educations.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl">
          No education history added yet. Click &quot;Add Degree&quot; to include college, university, or bootcamps.
        </div>
      ) : (
        <div className="space-y-4">
          {educations.map((edu, idx) => (
            <div
              key={edu.id}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-blue-400 font-bold px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/40">
                  Degree #{idx + 1}
                </span>
                <button
                  onClick={() => handleRemove(idx)}
                  className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                  title="Delete Education"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Institution */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-slate-300 font-semibold block">University / School Name *</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => handleUpdate(idx, 'institution', e.target.value)}
                    placeholder="e.g. University of California, Berkeley"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>

                {/* Degree */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Degree *</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleUpdate(idx, 'degree', e.target.value)}
                    placeholder="e.g. B.S., M.S., Ph.D., Bootcamp"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Field of Study */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Field of Study / Major</label>
                  <input
                    type="text"
                    value={edu.fieldOfStudy}
                    onChange={(e) => handleUpdate(idx, 'fieldOfStudy', e.target.value)}
                    placeholder="e.g. Computer Science &amp; Engineering"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Dates */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Years Attended</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => handleUpdate(idx, 'startDate', e.target.value)}
                      placeholder="e.g. 2018"
                      className="w-1/2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 font-mono text-[11px]"
                    />
                    <span className="text-slate-500">&ndash;</span>
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => handleUpdate(idx, 'endDate', e.target.value)}
                      placeholder="e.g. 2022"
                      className="w-1/2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 font-mono text-[11px]"
                    />
                  </div>
                </div>

                {/* GPA & Honors */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">GPA / Honors (Optional)</label>
                  <input
                    type="text"
                    value={edu.gpa || ''}
                    onChange={(e) => handleUpdate(idx, 'gpa', e.target.value)}
                    placeholder="e.g. 3.9 / 4.0, Magna Cum Laude"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 font-mono text-[11px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
