import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';

export const MinimalistExecutiveTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-10 sm:p-14 space-y-7 text-neutral-800 bg-white min-h-[1050px]">
      {/* Header */}
      <header className="space-y-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-950 font-serif">
              {personal.fullName || 'Executive Name'}
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 font-mono">
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-16 h-16 rounded-full object-cover grayscale contrast-125 border border-neutral-300"
            />
          )}
        </div>
        <ContactLinks
          personal={personal}
          accentColor={accent}
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-neutral-500 border-y border-neutral-200 py-2 font-mono"
        />
        {personal.summary && (
          <p className="text-xs text-neutral-600 leading-relaxed font-serif pt-1 max-w-3xl">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 shrink-0">
              Executive Experience
            </h2>
            <div className="h-px bg-neutral-200 w-full" />
          </div>
          <div className="space-y-5">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1.5 page-break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-950">{exp.role}</h3>
                    <p className="text-xs font-medium text-neutral-600 font-serif">{exp.company} &mdash; <span className="text-neutral-400 font-sans">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500">
                    {exp.startDate} &mdash; {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-neutral-600 italic font-serif">{exp.description}</p>}
                <BulletList bullets={exp.bullets} bulletClass="w-1 h-1 rounded-full bg-neutral-400 mt-2 shrink-0" />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 shrink-0">
              Leadership &amp; Competencies
            </h2>
            <div className="h-px bg-neutral-200 w-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="space-y-0.5">
                <span className="font-bold text-neutral-900 text-[11px] uppercase tracking-wider">{cat.name}</span>
                <p className="text-neutral-600 leading-normal">{cat.skills.join(' &bull; ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects & Initiatives */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 shrink-0">
              Strategic Initiatives &amp; Projects
            </h2>
            <div className="h-px bg-neutral-200 w-full" />
          </div>
          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id} className="space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-neutral-950">
                  <span>{proj.title} {proj.subtitle && <span className="font-normal text-neutral-500">({proj.subtitle})</span>}</span>
                  {proj.liveUrl && <span className="text-[10px] font-mono text-neutral-400">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                <BulletList bullets={proj.bullets} bulletClass="w-1 h-1 rounded-full bg-neutral-400 mt-2 shrink-0" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Credentials */}
      {(educations.length > 0 || certifications.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 page-break-inside-avoid">
          {educations.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 shrink-0">Education</h2>
                <div className="h-px bg-neutral-200 w-full" />
              </div>
              <div className="space-y-2 text-xs">
                {educations.map(edu => (
                  <div key={edu.id} className="space-y-0.5">
                    <div className="font-semibold text-neutral-950">{edu.institution}</div>
                    <div className="text-neutral-600">{edu.degree}, {edu.fieldOfStudy}</div>
                    <div className="text-[11px] font-mono text-neutral-400">{edu.startDate} &mdash; {edu.endDate} {edu.gpa && `• GPA: ${edu.gpa}`}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 shrink-0">Certifications</h2>
                <div className="h-px bg-neutral-200 w-full" />
              </div>
              <div className="space-y-2 text-xs">
                {certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-baseline">
                    <div>
                      <div className="font-semibold text-neutral-900">{cert.name}</div>
                      <div className="text-[11px] text-neutral-500">{cert.issuer}</div>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-400">{cert.date}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
