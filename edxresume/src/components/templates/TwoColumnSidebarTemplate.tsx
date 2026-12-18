import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { BulletList } from './TemplateHelpers';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink } from 'lucide-react';

export const TwoColumnSidebarTemplate: React.FC<{ data: ResumeData; theme: ThemeConfig }> = ({ data, theme }) => {
  const { personal, experiences, educations, skillCategories, projects, certifications, customSections } = data;
  const accent = theme.accentColor;

  return (
    <div className="grid grid-cols-12 min-h-[1050px] bg-white text-gray-800">
      {/* Left Sidebar (4 of 12 columns) */}
      <aside className="col-span-4 bg-slate-900 text-slate-100 p-6 sm:p-7 space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Avatar & Name */}
          <div className="text-center space-y-3">
            {personal.showAvatar && personal.avatarUrl ? (
              <img
                src={personal.avatarUrl}
                alt={personal.fullName}
                className="w-24 h-24 rounded-full mx-auto object-cover border-2 shadow-md"
                style={{ borderColor: accent }}
              />
            ) : (
              <div
                className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center text-white text-2xl font-black shadow-lg"
                style={{ backgroundColor: accent }}
              >
                {personal.fullName.split(' ').map(n => n[0]).join('').slice(0, 2) || 'CV'}
              </div>
            )}
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">{personal.fullName}</h1>
              <p className="text-xs font-medium text-slate-400 mt-0.5">{personal.title}</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-2 text-xs border-t border-slate-800 pt-4">
            <h2 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Contact</h2>
            <div className="space-y-2 text-slate-300">
              {personal.email && (
                <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-white truncate">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{personal.email}</span>
                </a>
              )}
              {personal.phone && (
                <a href={`tel:${personal.phone}`} className="flex items-center gap-2 hover:text-white">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span>{personal.phone}</span>
                </a>
              )}
              {personal.location && (
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span>{personal.location}</span>
                </div>
              )}
              {personal.website && (
                <a href={personal.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white truncate">
                  <Globe className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{personal.website.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              {personal.github && (
                <a href={`https://${personal.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white truncate">
                  <Github className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{personal.github.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              {personal.linkedin && (
                <a href={`https://${personal.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white truncate">
                  <Linkedin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{personal.linkedin.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
            </div>
          </div>

          {/* Education in Sidebar */}
          {educations.length > 0 && (
            <div className="space-y-2.5 border-t border-slate-800 pt-4">
              <h2 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Education</h2>
              <div className="space-y-3 text-xs">
                {educations.map(edu => (
                  <div key={edu.id} className="space-y-0.5">
                    <div className="font-bold text-white">{edu.institution}</div>
                    <div className="text-slate-300">{edu.degree}</div>
                    <div className="text-slate-400 text-[11px]">{edu.fieldOfStudy}</div>
                    <div className="text-[10px] font-mono text-slate-500">{edu.startDate} — {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills in Sidebar */}
          {skillCategories.length > 0 && (
            <div className="space-y-3 border-t border-slate-800 pt-4">
              <h2 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Skills</h2>
              <div className="space-y-2 text-xs">
                {skillCategories.map(cat => (
                  <div key={cat.id} className="space-y-1">
                    <span className="text-[11px] font-bold text-slate-300 block">{cat.name}</span>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((skill, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Certifications in Sidebar */}
        {certifications.length > 0 && (
          <div className="space-y-2 border-t border-slate-800 pt-4">
            <h2 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Certifications</h2>
            <div className="space-y-1.5 text-xs text-slate-300">
              {certifications.map(cert => (
                <div key={cert.id}>
                  <div className="font-medium text-white text-[11px]">{cert.name}</div>
                  <div className="text-[10px] text-slate-400">{cert.issuer} ({cert.date})</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Right Content Area (8 of 12 columns) */}
      <main className="col-span-8 p-7 sm:p-8 space-y-6">
        {/* Profile Summary */}
        {personal.summary && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 font-mono" style={{ color: accent, borderColor: accent }}>
              About Me / Executive Profile
            </h2>
            <p className="text-xs text-gray-700 leading-relaxed">
              {personal.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section className="space-y-3.5">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 font-mono" style={{ color: accent, borderColor: accent }}>
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map(exp => (
                <article key={exp.id} className="space-y-1 page-break-inside-avoid">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-bold text-gray-900">{exp.role}</h3>
                    <span className="text-[11px] font-mono text-gray-500">{exp.startDate} &ndash; {exp.isCurrent ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-xs font-semibold" style={{ color: accent }}>{exp.company} &bull; <span className="font-normal text-gray-500">{exp.location}</span></p>
                  {exp.description && <p className="text-xs text-gray-600 italic">{exp.description}</p>}
                  <BulletList bullets={exp.bullets} />
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="space-y-3 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 font-mono" style={{ color: accent, borderColor: accent }}>
              Featured Projects
            </h2>
            <div className="space-y-3">
              {projects.map(proj => (
                <div key={proj.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50/40 space-y-1 text-xs">
                  <div className="flex justify-between items-baseline font-bold text-gray-900">
                    <span>{proj.title}</span>
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 flex items-center gap-1 font-mono text-[10px]">
                        Link <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                  {proj.subtitle && <p className="text-[11px] text-gray-500">{proj.subtitle}</p>}
                  <div className="flex flex-wrap gap-1 py-0.5">
                    {proj.techStack.map((tech, i) => (
                      <span key={i} className="px-1.5 py-0.2 rounded bg-white border border-gray-200 text-gray-600 font-mono text-[10px]">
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

        {/* Custom Sections */}
        {customSections.map(cs => (
          <section key={cs.id} className="space-y-2 border-t pt-3 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider font-mono" style={{ color: accent }}>
              {cs.heading}
            </h2>
            <div className="space-y-2 text-xs">
              {cs.items.map(item => (
                <div key={item.id}>
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>{item.title}</span>
                    {item.date && <span className="text-gray-500 font-normal">{item.date}</span>}
                  </div>
                  {item.subtitle && <p className="text-gray-500 text-[11px] italic">{item.subtitle}</p>}
                  <p className="text-gray-700 mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};
