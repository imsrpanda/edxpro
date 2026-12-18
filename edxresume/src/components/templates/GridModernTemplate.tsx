import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { LayoutGrid, Layers } from 'lucide-react';

export const GridModernTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-10 space-y-5 text-gray-800 bg-white min-h-[1050px]">
      {/* Header Card */}
      <header className="p-6 rounded-2xl border-2 space-y-2 bg-gray-50/50" style={{ borderColor: accent }}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950">
              {personal.fullName}
            </h1>
            <p className="text-sm font-bold mt-0.5" style={{ color: accent }}>
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-16 h-16 rounded-xl object-cover border shadow-sm"
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} />
        {personal.summary && (
          <p className="text-xs text-gray-600 leading-relaxed pt-1">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Grid: Experience & Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (7 cols): Experience */}
        <div className="lg:col-span-7 space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: accent }}>
            <Layers className="w-3.5 h-3.5" /> Career History
          </h2>
          <div className="space-y-3">
            {experiences.map(exp => (
              <div key={exp.id} className="p-3.5 rounded-xl border border-gray-200 bg-white space-y-1 page-break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold text-xs text-gray-900">
                  <span>{exp.role}</span>
                  <span className="text-[10px] font-mono text-gray-500">{exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                <div className="text-[11px] font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></div>
                <BulletList bullets={exp.bullets} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column (5 cols): Skills, Education, Projects */}
        <div className="lg:col-span-5 space-y-4">
          {/* Skills */}
          {skillCategories.length > 0 && (
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Skills Matrix</h2>
              <div className="space-y-2 text-xs">
                {skillCategories.map(cat => (
                  <div key={cat.id}>
                    <span className="font-bold text-gray-900 text-[11px] block">{cat.name}</span>
                    <p className="text-gray-600 text-[10px] leading-relaxed">{cat.skills.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {educations.length > 0 && (
            <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Education</h2>
              <div className="space-y-2 text-xs">
                {educations.map(edu => (
                  <div key={edu.id}>
                    <div className="font-bold text-gray-900">{edu.institution}</div>
                    <div className="text-gray-600 text-[11px]">{edu.degree} in {edu.fieldOfStudy}</div>
                    <div className="text-[10px] font-mono text-gray-400">{edu.startDate} - {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2 page-break-inside-avoid">
              <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Projects</h2>
              <div className="space-y-2 text-xs">
                {projects.map(proj => (
                  <div key={proj.id} className="space-y-0.5">
                    <div className="font-bold text-gray-900">{proj.title}</div>
                    <p className="text-[11px] text-gray-600">{proj.bullets[0]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
