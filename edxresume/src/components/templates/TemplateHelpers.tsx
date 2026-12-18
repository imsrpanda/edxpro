import React from 'react';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PersonalInfo } from '../../types/resume';

interface ContactLinksProps {
  personal: PersonalInfo;
  accentColor: string;
  className?: string;
  iconClass?: string;
}

export const ContactLinks: React.FC<ContactLinksProps> = ({
  personal,
  accentColor,
  className = 'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-600',
  iconClass = 'w-3.5 h-3.5 text-gray-400 shrink-0'
}) => {
  return (
    <div className={className}>
      {personal.email && (
        <a href={`mailto:${personal.email}`} className="flex items-center gap-1 hover:underline">
          <Mail className={iconClass} style={{ color: accentColor }} />
          <span>{personal.email}</span>
        </a>
      )}
      {personal.phone && (
        <a href={`tel:${personal.phone}`} className="flex items-center gap-1 hover:underline">
          <Phone className={iconClass} style={{ color: accentColor }} />
          <span>{personal.phone}</span>
        </a>
      )}
      {personal.location && (
        <span className="flex items-center gap-1">
          <MapPin className={iconClass} style={{ color: accentColor }} />
          <span>{personal.location}</span>
        </span>
      )}
      {personal.website && (
        <a href={personal.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
          <Globe className={iconClass} style={{ color: accentColor }} />
          <span>{personal.website.replace(/^https?:\/\//, '')}</span>
        </a>
      )}
      {personal.github && (
        <a href={`https://${personal.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
          <Github className={iconClass} style={{ color: accentColor }} />
          <span>{personal.github.replace(/^https?:\/\//, '')}</span>
        </a>
      )}
      {personal.linkedin && (
        <a href={`https://${personal.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
          <Linkedin className={iconClass} style={{ color: accentColor }} />
          <span>{personal.linkedin.replace(/^https?:\/\//, '')}</span>
        </a>
      )}
    </div>
  );
};

export const BulletList: React.FC<{ bullets: string[]; bulletClass?: string }> = ({
  bullets,
  bulletClass = 'w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 shrink-0'
}) => {
  if (!bullets || bullets.length === 0) return null;
  return (
    <ul className="space-y-1.5 text-xs text-gray-700 leading-relaxed">
      {bullets.map((b, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className={bulletClass} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
};
