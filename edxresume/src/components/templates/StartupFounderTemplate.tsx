import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { Rocket, Target, Zap } from 'lucide-react';

export const StartupFounderTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-12 space-y-6 text-gray-800 bg-white min-h-[1050px]">
      {/* Header */}
      <header className="border-b-2 pb-5 space-y-2.5" style={{ borderColor: accent }}>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-white" style={{ backgroundColor: accent }}>
              <Rocket className="w-3 h-3" /> Growth &amp; Product Leader
            </div>
            <h1 className="text-3xl font-black tracking-tight text-gray-950">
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
              className="w-20 h-20 rounded-2xl object-cover border-2 shadow-sm"
              style={{ borderColor: accent }}
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} />
        {personal.summary && (
          <p className="text-xs text-gray-700 leading-relaxed pt-1">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Founder Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
            <Target className="w-3.5 h-3.5" /> Founder &amp; Leadership Track Record
          </h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1.5 p-3 rounded-xl border border-gray-100 bg-gray-50/40 page-break-inside-avoid">
                <div className="flex justify-between items-baseline flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-gray-950">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-gray-600 bg-white px-2 py-0.5 rounded border border-gray-200">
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

      {/* Ventures & Products Built */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
            <Zap className="w-3.5 h-3.5" /> Products Launched &amp; Key Milestones
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-3 rounded-xl border border-gray-200 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{proj.title}</span>
                  {proj.liveUrl && <span className="text-[10px] font-mono text-gray-500">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                {proj.subtitle && <p className="text-[11px] text-gray-500">{proj.subtitle}</p>}
                <div className="text-[10px] font-mono text-gray-600">{proj.techStack.join(', ')}</div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills Matrix */}
      {skillCategories.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1" style={{ color: accent }}>
            Strategic &amp; Technical Capabilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="p-2.5 rounded-lg border border-gray-200 bg-white">
                <span className="font-bold text-gray-900 block mb-1">{cat.name}</span>
                <p className="text-gray-600 text-[11px]">{cat.skills.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Credentials */}
      {educations.length > 0 && (
        <section className="space-y-2 border-t pt-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
            Education &amp; Background
          </h2>
          <div className="space-y-2 text-xs">
            {educations.map(edu => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <span className="font-bold text-gray-900">{edu.institution}</span> &mdash; {edu.degree} in {edu.fieldOfStudy}
                </div>
                <span className="font-mono text-gray-500 text-[11px]">{edu.startDate} — {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
