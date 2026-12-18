import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { ExternalLink, Award, BookOpen, Briefcase, GraduationCap, Code2, FolderGit2 } from 'lucide-react';

export const ModernTechTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="p-8 sm:p-10 space-y-6 text-gray-800 bg-white min-h-[1050px]">
      {/* Header */}
      <header className="border-b-2 pb-5 space-y-2.5" style={{ borderColor: accent }}>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950">
              {personal.fullName || 'Your Full Name'}
            </h1>
            <p className="text-base font-semibold" style={{ color: accent }}>
              {personal.title || 'Professional Title'}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-20 h-20 rounded-2xl object-cover border-2 shadow-sm shrink-0"
              style={{ borderColor: accent }}
            />
          )}
        </div>
        <ContactLinks personal={personal} accentColor={accent} />
        {personal.summary && (
          <p className="text-xs text-gray-600 leading-relaxed pt-1">
            {personal.summary}
          </p>
        )}
      </header>

      {/* Skills Bar */}
      {skillCategories.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: accent }}>
            <Code2 className="w-3.5 h-3.5" /> Technical Skills &amp; Competencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {skillCategories.map(cat => (
              <div key={cat.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-gray-900 block mb-1">{cat.name}:</span>
                <div className="flex flex-wrap gap-1">
                  {cat.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-white border border-slate-200 text-slate-800 shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
            <Briefcase className="w-3.5 h-3.5" /> Professional Experience
          </h2>
          <div className="space-y-4">
            {experiences.map(exp => (
              <article key={exp.id} className="space-y-1.5 page-break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-gray-950">{exp.role}</h3>
                    <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></p>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-gray-600 px-2 py-0.5 rounded bg-gray-100">
                    {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-xs text-gray-600 italic">{exp.description}</p>
                )}
                <BulletList bullets={exp.bullets} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="space-y-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
            <FolderGit2 className="w-3.5 h-3.5" /> Key Projects &amp; Open Source
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-3 rounded-xl border border-gray-200 bg-gray-50/50 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-gray-900">{proj.title}</h3>
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {proj.subtitle && <p className="text-[11px] text-gray-500">{proj.subtitle}</p>}
                <div className="flex flex-wrap gap-1">
                  {proj.techStack.map((tech, i) => (
                    <span key={i} className="text-[10px] font-mono px-1.5 py-0.2 bg-white rounded border border-gray-200 text-gray-700">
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

      {/* Education & Certifications Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
        {educations.length > 0 && (
          <section className="space-y-2 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </h2>
            <div className="space-y-2.5">
              {educations.map(edu => (
                <div key={edu.id} className="text-xs space-y-0.5">
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>{edu.institution}</span>
                    <span className="font-mono font-normal text-gray-500">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-gray-700">{edu.degree} in {edu.fieldOfStudy}</div>
                  {edu.gpa && <div className="text-[11px] text-gray-500">GPA: {edu.gpa} {edu.honors && `• ${edu.honors}`}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="space-y-2 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b pb-1" style={{ color: accent }}>
              <Award className="w-3.5 h-3.5" /> Certifications
            </h2>
            <div className="space-y-2 text-xs">
              {certifications.map(cert => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-gray-900">{cert.name}</span>
                    <span className="text-gray-500 block text-[11px]">{cert.issuer}</span>
                  </div>
                  <span className="font-mono text-[11px] text-gray-500">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Custom Sections */}
      {customSections.map(cs => (
        <section key={cs.id} className="space-y-2 border-t pt-3 page-break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
            {cs.heading}
          </h2>
          <div className="space-y-2">
            {cs.items.map(item => (
              <div key={item.id} className="text-xs">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{item.title}</span>
                  {item.date && <span className="text-gray-500 font-normal">{item.date}</span>}
                </div>
                {item.subtitle && <p className="text-gray-600 italic text-[11px]">{item.subtitle}</p>}
                <p className="text-gray-700 mt-0.5">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
