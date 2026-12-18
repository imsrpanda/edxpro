import React from 'react';
import { PersonalInfo } from '../../types/resume';
import { User, Mail, Phone, MapPin, Globe, Github, Linkedin, FileText, Image as ImageIcon } from 'lucide-react';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof PersonalInfo, value: any) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
        <User className="w-4 h-4 text-blue-400" />
        <h3 className="text-sm font-bold text-white">Personal Information &amp; Bio</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
        {/* Full Name */}
        <div className="space-y-1 sm:col-span-2">
          <label className="text-slate-300 font-semibold block">Full Name *</label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="e.g. Sarah Chen"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium"
          />
        </div>

        {/* Professional Title */}
        <div className="space-y-1 sm:col-span-2">
          <label className="text-slate-300 font-semibold block">Professional Title / Headline *</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. Staff Full-Stack & Distributed Systems Architect"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <Mail className="w-3 h-3 text-slate-400" /> Email Address *
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="sarah.chen@devmail.com"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <Phone className="w-3 h-3 text-slate-400" /> Phone Number
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (415) 890-4321"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" /> Location / Relocation
          </label>
          <input
            type="text"
            value={data.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="San Francisco, CA (Open to Remote)"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Portfolio Website */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <Globe className="w-3 h-3 text-slate-400" /> Portfolio Website
          </label>
          <input
            type="url"
            value={data.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
            placeholder="https://sarahchen.dev"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* GitHub */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <Github className="w-3 h-3 text-slate-400" /> GitHub Profile
          </label>
          <input
            type="text"
            value={data.github || ''}
            onChange={(e) => handleChange('github', e.target.value)}
            placeholder="github.com/sarahchen-io"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        {/* LinkedIn */}
        <div className="space-y-1">
          <label className="text-slate-300 font-semibold flex items-center gap-1">
            <Linkedin className="w-3 h-3 text-slate-400" /> LinkedIn Profile
          </label>
          <input
            type="text"
            value={data.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="linkedin.com/in/sarah-chen"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        {/* Photo URL & Toggle */}
        <div className="space-y-2 sm:col-span-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between">
            <label className="text-slate-300 font-semibold flex items-center gap-1.5 cursor-pointer">
              <ImageIcon className="w-3.5 h-3.5 text-blue-400" /> Include Profile Photo
            </label>
            <input
              type="checkbox"
              checked={data.showAvatar || false}
              onChange={(e) => handleChange('showAvatar', e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-0 bg-slate-950 border-slate-700 cursor-pointer"
            />
          </div>
          {data.showAvatar && (
            <input
              type="url"
              value={data.avatarUrl || ''}
              onChange={(e) => handleChange('avatarUrl', e.target.value)}
              placeholder="Paste image URL (e.g. Unsplash or direct PNG/JPG link)"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 font-mono"
            />
          )}
        </div>

        {/* Summary Bio */}
        <div className="space-y-1 sm:col-span-2">
          <label className="text-slate-300 font-semibold flex items-center justify-between">
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3 text-slate-400" /> Executive Summary / Bio
            </span>
            <span className="text-[10px] text-slate-500">2-4 high-impact sentences</span>
          </label>
          <textarea
            rows={3}
            value={data.summary}
            onChange={(e) => handleChange('summary', e.target.value)}
            placeholder="Brief overview of your career achievements, core specializations, and leadership impact..."
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
};
