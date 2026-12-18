import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { ShieldCheck, Building2, TrendingUp } from 'lucide-react';

export const CorporateEmeraldTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-10 sm:p-12 space-y-6 text-gray-800 bg-white min-h-[1050px]">
      {/* Corporate Header */}
      <header className="border-b-4 pb-5 space-y-2" style={{ borderColor: accent }}>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {personal.fullName}
            </h1>
            <p className="text-sm font-bold uppercase tracking-wider text-slate-600">
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-18 h-18 rounded-lg object-cover border-2 shadow-sm"
              style={{ borderColor: accent }}
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 font-medium" />
        {personal.summary && (
          <div className="p-3 rounded-lg bg-slate-50 border-l-4 border-slate-300 mt-2 text-xs text-slate-700 leading-relaxed" style={{ borderLeftColor: accent }}>
            {personal.summary}
          </div>
        )}
      </header>

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 pb-1 border-b" style={{ color: accent, borderColor: accent }}>
            <Building2 className="w-3.5 h-3.5" /> Corporate &amp; Professional Experience
          </h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1 page-break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="text-slate-500 font-normal">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {exp.startDate} &mdash; {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-slate-600 italic">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills Matrix */}
      {skillCategories.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ color: accent, borderColor: accent }}>
            Core Competencies &amp; Technical Capabilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="p-2.5 rounded bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">{cat.name}:</span>
                <p className="text-slate-600 leading-relaxed text-[11px]">{cat.skills.join(' • ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects / Key Accomplishments */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 pb-1 border-b" style={{ color: accent, borderColor: accent }}>
            <TrendingUp className="w-3.5 h-3.5" /> Major Enterprise Projects &amp; Results
          </h2>
          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id} className="text-xs space-y-1">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{proj.title} {proj.subtitle && <span className="font-normal text-slate-500">({proj.subtitle})</span>}</span>
                  {proj.liveUrl && <span className="text-[10px] font-mono text-slate-400">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 page-break-inside-avoid">
        {educations.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ color: accent, borderColor: accent }}>
              Education
            </h2>
            <div className="space-y-2 text-xs">
              {educations.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-slate-900">{edu.institution}</div>
                  <div className="text-slate-600">{edu.degree} in {edu.fieldOfStudy}</div>
                  <div className="text-[11px] font-mono text-slate-400">{edu.startDate} — {edu.endDate} {edu.honors && `• ${edu.honors}`}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ color: accent, borderColor: accent }}>
              Credentials
            </h2>
            <div className="space-y-1.5 text-xs">
              {certifications.map(cert => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-slate-900">{cert.name}</span>
                    <span className="text-slate-500 text-[11px] block">{cert.issuer}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
