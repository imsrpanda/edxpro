import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { BookOpen, GraduationCap, Award } from 'lucide-react';

export const AcademicCvTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-10 sm:p-14 space-y-6 text-gray-900 bg-white min-h-[1050px] font-serif">
      {/* Academic Header */}
      <header className="text-center space-y-2 border-b pb-5 border-gray-300">
        <h1 className="text-2xl sm:text-3xl font-normal tracking-normal text-gray-950">
          {personal.fullName || 'Academic Full Name'}
        </h1>
        <p className="text-sm italic text-gray-600 font-sans">
          {personal.title}
        </p>
        <ContactLinks
          personal={personal}
          accentColor={accent}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-gray-600 font-sans"
        />
        {personal.summary && (
          <p className="text-xs text-gray-700 leading-relaxed max-w-3xl mx-auto pt-2 text-justify">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Education First for Academic CVs */}
      {educations.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-0.5 font-sans" style={{ color: accent }}>
            Education &amp; Academic Degrees
          </h2>
          <div className="space-y-3 text-xs">
            {educations.map(edu => (
              <div key={edu.id} className="space-y-0.5 page-break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold">
                  <span>{edu.institution}</span>
                  <span className="font-sans font-normal text-gray-500">{edu.startDate} &ndash; {edu.endDate}</span>
                </div>
                <div className="text-gray-800 italic">{edu.degree} in {edu.fieldOfStudy}</div>
                {edu.gpa && <div className="text-[11px] text-gray-600 font-sans">GPA: {edu.gpa} {edu.honors && `| Honors: ${edu.honors}`}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Research & Academic Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-0.5 font-sans" style={{ color: accent }}>
            Research &amp; Professional Appointments
          </h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1 text-xs page-break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold">
                  <div>
                    <span className="text-gray-950">{exp.role}</span>
                    <span className="text-gray-600 font-normal">, {exp.company} &mdash; {exp.location}</span>
                  </div>
                  <span className="font-sans font-normal text-gray-500 text-[11px]">
                    {exp.startDate} &ndash; {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-gray-600 italic text-[11px]">{exp.description}</p>}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Publications / Custom Sections */}
      {customSections.map(cs => (
        <section key={cs.id} className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-0.5 font-sans" style={{ color: accent }}>
            {cs.heading}
          </h2>
          <div className="space-y-2 text-xs">
            {cs.items.map(item => (
              <div key={item.id} className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{item.title}</span>
                  {item.date && <span className="font-sans font-normal text-gray-500">{item.date}</span>}
                </div>
                {item.subtitle && <p className="italic text-gray-600">{item.subtitle}</p>}
                <p className="text-gray-700 font-sans text-[11px]">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Research Projects */}
      {projects.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-0.5 font-sans" style={{ color: accent }}>
            Research Projects &amp; Software Tools
          </h2>
          <div className="space-y-2 text-xs">
            {projects.map(proj => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex justify-between font-bold">
                  <span>{proj.title}</span>
                  {proj.liveUrl && <span className="font-sans font-normal text-gray-500">{proj.liveUrl.replace(/^https?:\/\//, '')}</span>}
                </div>
                <div className="text-[11px] text-gray-600 font-sans">Methodologies: {proj.techStack.join(', ')}</div>
                <BulletList bullets={proj.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Honors */}
      {skillCategories.length > 0 && (
        <section className="space-y-2 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-0.5 font-sans" style={{ color: accent }}>
            Methodologies &amp; Technical Skills
          </h2>
          <div className="space-y-1 text-xs font-sans">
            {skillCategories.map(cat => (
              <div key={cat.id} className="flex gap-2">
                <span className="font-bold text-gray-900">{cat.name}:</span>
                <span className="text-gray-700">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
