import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ContactLinks, BulletList } from './TemplateHelpers';
import { Terminal, Shield, Cpu } from 'lucide-react';

export const CyberDarkAccentTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="text-slate-800 bg-white min-h-[1050px] overflow-hidden">
      {/* Dark Cyber Header Bar */}
      <header className="bg-slate-950 text-white p-8 sm:p-10 space-y-3 relative">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-cyan-400 font-bold border border-slate-700">
              <Terminal className="w-3 h-3 text-cyan-400" /> SYSTEM ARCHITECT
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white font-mono">
              {personal.fullName || 'User_01'}
            </h1>
            <p className="text-sm font-semibold" style={{ color: accent }}>
              {personal.title}
            </p>
          </div>
          {personal.showAvatar && personal.avatarUrl && (
            <img
              src={personal.avatarUrl}
              alt={personal.fullName}
              className="w-20 h-20 rounded-xl object-cover border-2 shadow-lg"
              style={{ borderColor: accent }}
            />
          )}
        </div>
        <ContactLinks
          personal={personal}
          accentColor="#38bdf8"
          className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300 font-mono"
        />
        {personal.summary && (
          <p className="text-xs text-slate-300 leading-relaxed font-mono pt-1">
            // {personal.summary}
          </p>
        )}
      </header>

      {/* Main Content Body */}
      <div className="p-8 sm:p-10 space-y-6">
        {/* Skills Pills */}
        {skillCategories.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" style={{ color: accent }} /> Technical Arsenal
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillCategories.map(cat => (
                <div key={cat.id} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50">
                  <span className="font-mono font-bold text-slate-900 block mb-1 text-[11px]">&gt; {cat.name}</span>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((skill, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-semibold">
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
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 border-b pb-1">
              <Shield className="w-3.5 h-3.5" style={{ color: accent }} /> Deployments &amp; Career History
            </h2>
            <div className="space-y-4">
              {experiences.map(exp => (
                <article key={exp.id} className="space-y-1.5 page-break-inside-avoid">
                  <div className="flex justify-between items-baseline flex-wrap gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-950 font-mono">{exp.role}</h3>
                      <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-slate-500">{exp.location}</span></p>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {exp.startDate} &mdash; {exp.isCurrent ? 'Current' : exp.endDate}
                    </span>
                  </div>
                  {exp.description && <p className="text-xs text-slate-600 italic">{exp.description}</p>}
                  <BulletList bullets={exp.bullets} />
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="space-y-3 page-break-inside-avoid">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
              Engineered Repositories &amp; Systems
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.map(proj => (
                <div key={proj.id} className="p-3 rounded-xl border border-slate-200 bg-white space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-slate-900 font-mono">
                    <span>{proj.title}</span>
                    {proj.liveUrl && <span className="text-[10px] text-slate-400 font-normal">live_url</span>}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">{proj.techStack.join(', ')}</div>
                  <BulletList bullets={proj.bullets} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 page-break-inside-avoid">
          {educations.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
                Academic Degrees
              </h2>
              <div className="space-y-2 text-xs">
                {educations.map(edu => (
                  <div key={edu.id}>
                    <div className="font-bold text-slate-900">{edu.institution}</div>
                    <div className="text-slate-600">{edu.degree} in {edu.fieldOfStudy}</div>
                    <div className="text-[11px] font-mono text-slate-400">{edu.startDate} — {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
                Verified Certifications
              </h2>
              <div className="space-y-1.5 text-xs">
                {certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900">{cert.name}</span>
                    <span className="font-mono text-[10px] text-slate-400">{cert.date}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
