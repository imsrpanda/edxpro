import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';

export const CompactOnePagerTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-6 sm:p-8 space-y-3.5 text-gray-900 bg-white min-h-[1050px] leading-tight">
      {/* High-Density Header */}
      <header className="border-b-2 pb-2.5 flex justify-between items-baseline flex-wrap gap-2" style={{ borderColor: accent }}>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-gray-950 uppercase">{personal.fullName}</h1>
          <p className="text-xs font-bold" style={{ color: accent }}>{personal.title}</p>
        </div>
        <ContactLinks
          personal={personal}
          accentColor={accent}
          className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-gray-600 font-mono"
        />
      </header>

      {personal.summary && (
        <p className="text-[11px] text-gray-700 leading-snug">
          {personal.summary}
        </p>
      )}

      {/* Skills Top Ribbon */}
      {skillCategories.length > 0 && (
        <section className="bg-gray-50 border p-2 rounded-lg space-y-0.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono">Core Skills</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 text-[11px]">
            {skillCategories.map(cat => (
              <div key={cat.id}>
                <strong className="text-gray-900 block text-[10px]">{cat.name}:</strong>
                <span className="text-gray-600 truncate block">{cat.skills.slice(0, 4).join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: accent }}>
            Professional Experience
          </h2>
          <div className="space-y-2.5">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-0.5">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-gray-950">{exp.role}</span>
                    <span className="text-gray-700"> &mdash; {exp.company} ({exp.location})</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">{exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5 leading-snug">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-1.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: accent }}>
            Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {projects.map(proj => (
              <div key={proj.id} className="border p-2 rounded bg-gray-50/50 space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{proj.title}</span>
                  {proj.liveUrl && <span className="text-[10px] font-mono text-gray-500">Live</span>}
                </div>
                <div className="text-[10px] text-gray-500 font-mono">{proj.techStack.join(', ')}</div>
                <p className="text-[11px] text-gray-700">{proj.bullets[0]}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs */}
      <div className="grid grid-cols-2 gap-4 pt-1">
        {educations.length > 0 && (
          <section className="space-y-1">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: accent }}>
              Education
            </h2>
            {educations.map(edu => (
              <div key={edu.id} className="text-[11px]">
                <div className="font-bold text-gray-900">{edu.institution}</div>
                <div className="text-gray-600">{edu.degree} ({edu.startDate} - {edu.endDate})</div>
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section className="space-y-1">
            <h2 className="text-[11px] font-bold uppercase tracking-wider border-b pb-0.5" style={{ color: accent }}>
              Certifications
            </h2>
            {certifications.map(cert => (
              <div key={cert.id} className="text-[11px] flex justify-between">
                <span className="font-bold text-gray-900">{cert.name}</span>
                <span className="text-gray-500 font-mono text-[10px]">{cert.date}</span>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};
