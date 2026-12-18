import React from 'react';
import { CertificationItem } from '../../types/resume';
import { Award, Plus, Trash2 } from 'lucide-react';

interface CertificationsFormProps {
  certifications: CertificationItem[];
  onChange: (updated: CertificationItem[]) => void;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({ certifications, onChange }) => {
  const handleAdd = () => {
    const newItem: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      date: '',
      url: ''
    };
    onChange([...certifications, newItem]);
  };

  const handleUpdate = (index: number, field: keyof CertificationItem, value: string) => {
    const updated = [...certifications];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    onChange(certifications.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Certifications &amp; Credentials ({certifications.length})</h3>
        </div>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Certificate
        </button>
      </div>

      <div className="space-y-3">
        {certifications.map((cert, idx) => (
          <div key={cert.id} className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1 text-xs">
              <input
                type="text"
                value={cert.name}
                onChange={(e) => handleUpdate(idx, 'name', e.target.value)}
                placeholder="Certificate Name (e.g. AWS Solutions Architect)"
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-bold"
              />
              <input
                type="text"
                value={cert.issuer}
                onChange={(e) => handleUpdate(idx, 'issuer', e.target.value)}
                placeholder="Issuer (e.g. Amazon Web Services, CNCF)"
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={cert.date}
                onChange={(e) => handleUpdate(idx, 'date', e.target.value)}
                placeholder="Year (e.g. 2024)"
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-mono text-[11px]"
              />
            </div>
            <button
              onClick={() => handleRemove(idx)}
              className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
