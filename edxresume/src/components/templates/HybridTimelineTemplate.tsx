import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { GitCommit, Calendar } from 'lucide-react';

export const HybridTimelineTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-12 space-y-6 text-gray-800 bg-white min-h-[1050px]">
      {/* Header */}
      <header className="border-b-2 pb-5 space-y-2" style={{ borderColor: accent }}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950">
              {personal.fullName}
            </h1>
            <p className="text-sm font-semibold" style={{ color: accent }}>
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-18 h-18 rounded-2xl object-cover border-2 shadow-sm"
              style={{ borderColor: accent }}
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

      {/* Timeline Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: accent }}>
            <Calendar className="w-3.5 h-3.5" /> Chronological Experience Timeline
          </h2>
          <div className="relative pl-6 space-y-4 border-l-2 ml-2" style={{ borderColor: `${accent}40` }}>
            {experiences.map(exp => (
              <article key={exp.id} className="relative space-y-1 page-break-inside-avoid">
                {/* Timeline Dot */}
                <div
                  className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex justify-between items-baseline flex-wrap gap-1">
                  <div>
                    <h3 className="text-sm font-bold text-gray-950">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-200">
                    {exp.startDate} &mdash; {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-gray-600 italic">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
            Key Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-3 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1 text-xs">
                <div className="font-bold text-gray-900">{proj.title}</div>
                <div className="text-[10px] font-mono text-gray-500">{proj.techStack.join(', ')}</div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Education */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 page-break-inside-avoid">
        {skillCategories.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Skills Matrix</h2>
            <div className="space-y-1.5 text-xs">
              {skillCategories.map(cat => (
                <div key={cat.id}>
                  <strong className="text-gray-900 text-[11px] block">{cat.name}:</strong>
                  <span className="text-gray-600 text-[11px]">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {educations.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Education</h2>
            <div className="space-y-2 text-xs">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-gray-900">{edu.institution}</div>
                  <div className="text-gray-600">{edu.degree} in {edu.fieldOfStudy}</div>
                  <div className="text-[10px] font-mono text-gray-400">{edu.startDate} — {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
