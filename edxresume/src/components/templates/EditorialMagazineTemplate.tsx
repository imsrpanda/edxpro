import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';

export const EditorialMagazineTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-10 sm:p-14 space-y-6 text-gray-900 bg-white min-h-[1050px]">
      {/* Magazine Editorial Header */}
      <header className="space-y-3 border-b-2 border-gray-950 pb-5">
        <div className="flex justify-between items-baseline">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-gray-950 font-display">
              {personal.fullName}
            </h1>
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mt-1">
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-18 h-18 rounded-full object-cover grayscale contrast-125 border-2 border-gray-950"
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 font-mono" />
        {personal.summary && (
          <p className="text-xs text-gray-700 leading-relaxed font-serif text-justify pt-1">
            <span className="text-2xl font-bold float-left mr-2 leading-none font-display" style={{ color: accent }}>
              {personal.summary.charAt(0)}
            </span>
            {personal.summary.slice(1)}
          </p>
        )}
      </header>

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-950 shrink-0 font-display">
              Curriculum &bull; Career
            </h2>
            <div className="h-px bg-gray-300 flex-1" />
          </div>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1.5 page-break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-sm font-bold text-gray-950">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="text-gray-500 font-normal">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono text-gray-500">
                    {exp.startDate} &mdash; {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-gray-600 italic font-serif">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-950 shrink-0 font-display">
              Select Engagements
            </h2>
            <div className="h-px bg-gray-300 flex-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {projects.map(proj => (
              <div key={proj.id} className="p-3 border border-gray-200 rounded space-y-1 text-xs">
                <div className="font-bold text-gray-950">{proj.title}</div>
                {proj.subtitle && <p className="text-[11px] text-gray-500">{proj.subtitle}</p>}
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Education */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 page-break-inside-avoid">
        {skillCategories.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-950 font-display">Expertise</h2>
            <div className="space-y-1.5 text-xs">
              {skillCategories.map(cat => (
                <div key={cat.id}>
                  <strong className="text-gray-900 block font-sans text-[11px]">{cat.name}:</strong>
                  <span className="text-gray-600">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {educations.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-950 font-display">Education</h2>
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
