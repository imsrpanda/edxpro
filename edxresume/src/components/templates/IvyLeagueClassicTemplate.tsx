import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';

export const IvyLeagueClassicTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;

  return (
    <div className="p-10 sm:p-14 space-y-5 text-gray-950 bg-white min-h-[1050px] font-serif leading-normal">
      {/* Centered Traditional Header */}
      <header className="text-center space-y-1 border-b border-gray-900 pb-3">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-normal uppercase">
          {personal.fullName || 'Candidate Full Name'}
        </h1>
        <p className="text-xs italic text-gray-700">
          {personal.title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs text-gray-800 font-sans">
          {personal.location && <span>{personal.location}</span>}
          {personal.phone && <span>&bull; {personal.phone}</span>}
          {personal.email && (
            <span>&bull; <a href={`mailto:${personal.email}`} className="underline">{personal.email}</a></span>
          )}
          {personal.linkedin && (
            <span>&bull; <a href={`https://${personal.linkedin.replace(/^https?:\/\//, '')}`} className="underline">{personal.linkedin}</a></span>
          )}
          {personal.website && (
            <span>&bull; <a href={personal.website} className="underline">{personal.website.replace(/^https?:\/\//, '')}</a></span>
          )}
        </div>
      </header>

      {/* Summary */}
      {personal.summary && (
        <section className="space-y-1">
          <p className="text-xs text-gray-800 text-justify leading-relaxed">
            {personal.summary}
          </p>
        </section>
      )}

      {/* Education First for Ivy League */}
      {educations.length > 0 && (
        <section className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-800 pb-0.5 font-sans">
            Education
          </h2>
          <div className="space-y-2 text-xs">
            {educations.map(edu => (
              <div key={edu.id} className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{edu.institution}</span>
                  <span className="font-sans font-normal text-[11px]">{edu.startDate} &ndash; {edu.endDate}</span>
                </div>
                <div className="flex justify-between text-gray-800">
                  <span>{edu.degree} in {edu.fieldOfStudy}</span>
                  <span className="font-sans text-[11px] text-gray-600">{edu.location}</span>
                </div>
                {edu.gpa && <div className="text-[11px] font-sans text-gray-600">GPA: {edu.gpa} {edu.honors && `• ${edu.honors}`}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-800 pb-0.5 font-sans">
            Professional Experience
          </h2>
          <div className="space-y-3.5">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1 page-break-inside-avoid text-xs">
                <div className="flex justify-between font-bold">
                  <span>{exp.company} &mdash; {exp.role}</span>
                  <span className="font-sans font-normal text-[11px]">{exp.startDate} &ndash; {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                {exp.description && <p className="italic text-gray-700 text-[11px]">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Selected Projects */}
      {projects.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-800 pb-0.5 font-sans">
            Selected Projects &amp; Engagements
          </h2>
          <div className="space-y-2.5 text-xs">
            {projects.map(proj => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{proj.title} {proj.subtitle && <span className="font-normal italic">({proj.subtitle})</span>}</span>
                  {proj.liveUrl && <span className="font-sans text-[10px] text-gray-600">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Certifications */}
      {(skillCategories.length > 0 || certifications.length > 0) && (
        <section className="space-y-1.5 border-t border-gray-800 pt-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider font-sans">
            Skills &amp; Professional Credentials
          </h2>
          <div className="space-y-1 text-xs text-gray-800">
            {skillCategories.map(cat => (
              <div key={cat.id} className="flex gap-2">
                <strong className="font-bold">{cat.name}:</strong>
                <span>{cat.skills.join(', ')}</span>
              </div>
            ))}
            {certifications.map(cert => (
              <div key={cert.id} className="flex gap-2">
                <strong className="font-bold">Certification:</strong>
                <span>{cert.name} &mdash; {cert.issuer} ({cert.date})</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
