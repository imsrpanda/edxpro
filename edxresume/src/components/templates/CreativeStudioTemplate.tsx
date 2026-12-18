import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { Sparkles, Palette, ExternalLink } from 'lucide-react';

export const CreativeStudioTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-12 space-y-6 text-gray-800 bg-white min-h-[1050px]">
      {/* Creative Header Banner */}
      <header className="rounded-2xl p-6 sm:p-7 relative overflow-hidden text-white shadow-md" style={{ backgroundColor: accent }}>
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs font-bold inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Creative Portfolio
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {personal.fullName || 'Creative Name'}
            </h1>
            <p className="text-sm font-medium text-white/90">
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-lg shrink-0"
            />
          )}
        </div>
      </header>

      {/* Contact Links & Bio */}
      <div className="space-y-3 border-b pb-4 border-gray-200">
        <ContactLinks personal={personal} accentColor={accent} />
        {personal.summary && (
          <p className="text-xs text-gray-600 leading-relaxed italic">
            "{personal.summary}"
          </p>
        )}
      </div>

      {/* Projects Showcase (Elevated for Creatives) */}
      {projects.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5" style={{ color: accent }}>
            <Palette className="w-3.5 h-3.5" /> Featured Works &amp; Case Studies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {projects.map(proj => (
              <div key={proj.id} className="p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50/70 hover:border-gray-200 space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-gray-900">{proj.title}</h3>
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {proj.subtitle && <p className="text-[11px] font-medium text-gray-500">{proj.subtitle}</p>}
                <div className="flex flex-wrap gap-1">
                  {proj.techStack.map((tech, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700 font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="text-xs font-black uppercase tracking-wider" style={{ color: accent }}>
            Career Progression
          </h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="p-4 rounded-xl border border-gray-100 bg-white shadow-2xs space-y-1.5 page-break-inside-avoid">
                <div className="flex justify-between items-baseline flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-gray-950">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono text-gray-500">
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

      {/* Skills Matrix */}
      {skillCategories.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider" style={{ color: accent }}>
            Toolbox &amp; Expertise
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="p-2.5 rounded-xl bg-gray-50 border border-gray-200">
                <span className="font-bold text-gray-900 block mb-1">{cat.name}</span>
                <p className="text-gray-600 text-[11px] leading-relaxed">{cat.skills.join(' • ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 page-break-inside-avoid">
        {educations.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider" style={{ color: accent }}>
              Education
            </h2>
            <div className="space-y-2 text-xs">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-gray-900">{edu.institution}</div>
                  <div className="text-gray-600">{edu.degree} &bull; {edu.fieldOfStudy}</div>
                  <div className="text-[10px] font-mono text-gray-400">{edu.startDate} &mdash; {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider" style={{ color: accent }}>
              Recognition
            </h2>
            <div className="space-y-1.5 text-xs">
              {certifications.map(cert => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <span className="font-bold text-gray-900">{cert.name}</span>
                  <span className="text-[10px] font-mono text-gray-400">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
