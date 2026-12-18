import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';

export const NordicCleanTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-10 sm:p-12 space-y-6 text-slate-800 bg-white min-h-[1050px]">
      {/* Nordic Minimalist Header */}
      <header className="space-y-3 pb-5 border-b border-slate-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-slate-950 font-sans">
              <span className="font-extrabold">{personal.fullName.split(' ')[0]}</span>{' '}
              {personal.fullName.split(' ').slice(1).join(' ')}
            </h1>
            <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mt-0.5">
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-16 h-16 rounded-xl object-cover border border-slate-200"
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 font-mono" />
        {personal.summary && (
          <p className="text-xs text-slate-600 leading-relaxed pt-1">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              01 &bull; Experience
            </h2>
            <div className="h-px bg-slate-200 flex-1" />
          </div>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1 page-break-inside-avoid">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{exp.role}</span>
                    <span className="text-slate-500"> / {exp.company} &mdash; {exp.location}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {exp.startDate} &mdash; {exp.isCurrent ? 'Current' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-slate-500 italic">{exp.description}</p>}
                <BulletList bullets={exp.bullets} bulletClass="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              02 &bull; Projects &amp; Work
            </h2>
            <div className="h-px bg-slate-200 flex-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-3 rounded-lg border border-slate-200 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{proj.title}</span>
                  {proj.liveUrl && <span className="text-[10px] font-mono text-slate-400">View</span>}
                </div>
                <div className="text-[10px] font-mono text-slate-400">{proj.techStack.join(' / ')}</div>
                <BulletList bullets={proj.bullets} bulletClass="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <section className="space-y-2.5 page-break-inside-avoid">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              03 &bull; Skills &amp; Stack
            </h2>
            <div className="h-px bg-slate-200 flex-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="p-2 border border-slate-100 rounded">
                <span className="font-bold text-slate-900 block mb-0.5">{cat.name}</span>
                <p className="text-slate-600 font-mono text-[11px]">{cat.skills.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 page-break-inside-avoid">
        {educations.length > 0 && (
          <section className="space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">04 &bull; Education</h2>
              <div className="h-px bg-slate-200 flex-1" />
            </div>
            <div className="space-y-1.5 text-xs">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-slate-900">{edu.institution}</div>
                  <div className="text-slate-600 text-[11px]">{edu.degree} &bull; {edu.fieldOfStudy}</div>
                  <div className="text-[10px] font-mono text-slate-400">{edu.startDate} — {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">05 &bull; Certifications</h2>
              <div className="h-px bg-slate-200 flex-1" />
            </div>
            <div className="space-y-1.5 text-xs">
              {certifications.map(cert => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <span className="font-medium text-slate-900">{cert.name}</span>
                  <span className="font-mono text-[10px] text-slate-400">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
