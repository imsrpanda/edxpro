import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { BulletList } from './TemplateHelpers';

export const SiliconValleyAtsTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-12 space-y-5 text-gray-900 bg-white min-h-[1050px] leading-relaxed">
      {/* ATS-Optimized Centered Header */}
      <header className="text-center space-y-1.5 border-b pb-4 border-gray-300">
        <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide text-gray-950">
          {personal.fullName || 'Your Name'}
        </h1>
        <p className="text-sm font-semibold tracking-normal text-gray-700">
          {personal.title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-gray-600 font-mono">
          {personal.location && <span>{personal.location}</span>}
          {personal.phone && <span>&bull; {personal.phone}</span>}
          {personal.email && (
            <span>&bull; <a href={`mailto:${personal.email}`} className="underline">{personal.email}</a></span>
          )}
          {personal.linkedin && (
            <span>&bull; <a href={`https://${personal.linkedin.replace(/^https?:\/\//, '')}`} className="underline">{personal.linkedin}</a></span>
          )}
          {personal.github && (
            <span>&bull; <a href={`https://${personal.github.replace(/^https?:\/\//, '')}`} className="underline">{personal.github}</a></span>
          )}
          {personal.website && (
            <span>&bull; <a href={personal.website} className="underline">{personal.website}</a></span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {personal.summary && (
        <section className="space-y-1">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Professional Summary
          </h2>
          <p className="text-xs text-gray-800 leading-normal">
            {personal.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Work Experience
          </h2>
          <div className="space-y-3.5">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1 page-break-inside-avoid">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-gray-950 text-sm">{exp.role}</span>
                    <span className="text-gray-700 font-semibold"> &mdash; {exp.company}</span>
                  </div>
                  <span className="text-gray-600 font-mono text-[11px]">
                    {exp.startDate} &ndash; {exp.isCurrent ? 'Present' : exp.endDate} | {exp.location}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-gray-600 italic">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <section className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Technical &amp; Core Skills
          </h2>
          <div className="space-y-1 text-xs text-gray-800">
            {skillCategories.map(cat => (
              <div key={cat.id} className="flex items-baseline gap-2">
                <span className="font-bold shrink-0">{cat.name}:</span>
                <span className="text-gray-700">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-2.5 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Selected Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map(proj => (
              <div key={proj.id} className="space-y-0.5 text-xs">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{proj.title} {proj.subtitle && <span className="font-normal text-gray-600">({proj.subtitle})</span>}</span>
                  {proj.liveUrl && <span className="text-[11px] font-mono text-gray-500">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                <div className="text-[11px] text-gray-600 font-mono">Technologies: {proj.techStack.join(', ')}</div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <section className="space-y-1.5 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Education
          </h2>
          <div className="space-y-2 text-xs">
            {educations.map(edu => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-gray-950">{edu.institution}</span>
                  <span className="text-gray-700"> &mdash; {edu.degree} in {edu.fieldOfStudy}</span>
                  {edu.gpa && <span className="text-gray-500 text-[11px]"> (GPA: {edu.gpa})</span>}
                </div>
                <span className="text-gray-600 font-mono text-[11px]">{edu.startDate} &ndash; {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="space-y-1 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            Certifications &amp; Credentials
          </h2>
          <div className="text-xs space-y-1">
            {certifications.map(cert => (
              <div key={cert.id} className="flex justify-between">
                <span><strong className="text-gray-900">{cert.name}</strong> &mdash; {cert.issuer}</span>
                <span className="font-mono text-gray-500 text-[11px]">{cert.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Custom Sections */}
      {customSections.map(cs => (
        <section key={cs.id} className="space-y-1 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-900 pb-0.5" style={{ color: accent }}>
            {cs.heading}
          </h2>
          <div className="space-y-1.5 text-xs">
            {cs.items.map(item => (
              <div key={item.id} className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{item.title}</span>
                  {item.date && <span className="font-mono font-normal text-gray-500 text-[11px]">{item.date}</span>}
                </div>
                {item.subtitle && <p className="italic text-gray-600 text-[11px]">{item.subtitle}</p>}
                <p className="text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
