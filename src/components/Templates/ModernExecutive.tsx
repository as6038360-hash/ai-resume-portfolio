import React from 'react';
import type { ResumeData } from '../../types/resume';
import { Mail, Phone, MapPin, Globe, Link } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const ModernExecutive: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, workExperiences, educations, skillCategories, projects, certifications, styleSettings } = data;
  const primaryColor = styleSettings.primaryColor || '#2563eb';

  const fontClass = {
    'Inter': 'font-inter',
    'Roboto': 'font-roboto',
    'Playfair Display': 'font-playfair',
    'Merriweather': 'font-merriweather',
    'Space Grotesk': 'font-space'
  }[styleSettings.fontFamily] || 'font-inter';

  return (
    <div
      className={`bg-white text-slate-900 w-full min-h-[1050px] shadow-2xl p-8 rounded-sm ${fontClass} flex flex-col`}
      style={{ borderTop: `6px solid ${primaryColor}` }}
    >
      {/* Header Section */}
      <div className="border-b border-slate-200 pb-5 mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900" style={{ color: primaryColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-base font-semibold text-slate-600 uppercase tracking-wide mt-1">
          {personalInfo.jobTitle || 'Target Position'}
        </p>

        {/* Contact Links Bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 mt-3.5">
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Link className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Link className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.github}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{personalInfo.website}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1 mb-2">
            Executive Summary
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed font-normal">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Main Grid Body (2 columns: Experience left, Skills & Education right) */}
      <div className="grid grid-cols-12 gap-6 flex-1">
        
        {/* Left Column: Work Experience & Projects (8 cols) */}
        <div className="col-span-8 space-y-6">
          {workExperiences.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-200 pb-1 mb-3.5" style={{ color: primaryColor }}>
                Professional Experience
              </h2>
              <div className="space-y-4">
                {workExperiences.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-sm font-bold text-slate-900">{exp.position}</h3>
                      <span className="text-[11px] font-medium text-slate-500 font-mono">
                        {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>{exp.company}</span>
                      <span className="text-[11px] font-normal text-slate-500">{exp.location}</span>
                    </div>
                    <ul className="list-disc list-outside ml-3.5 text-xs text-slate-700 space-y-1 leading-relaxed">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-200 pb-1 mb-3" style={{ color: primaryColor }}>
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="space-y-1 text-xs">
                    <div className="flex items-baseline justify-between font-bold text-slate-900">
                      <span>{proj.name}</span>
                      {proj.link && <span className="text-[11px] font-normal text-slate-500">{proj.link}</span>}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Skills, Education & Certifications (4 cols) */}
        <div className="col-span-4 space-y-6 border-l border-slate-100 pl-4">
          
          {/* Skills */}
          {skillCategories.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-200 pb-1 mb-3" style={{ color: primaryColor }}>
                Technical Skills
              </h2>
              <div className="space-y-3">
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1 text-xs">
                    <h3 className="font-bold text-slate-800">{cat.categoryName}</h3>
                    <p className="text-slate-600 leading-normal">{cat.skills.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {educations.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-200 pb-1 mb-3" style={{ color: primaryColor }}>
                Education
              </h2>
              <div className="space-y-3">
                {educations.map((edu) => (
                  <div key={edu.id} className="space-y-0.5 text-xs">
                    <h3 className="font-bold text-slate-900">{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}</h3>
                    <p className="text-slate-700 font-medium">{edu.institution}</p>
                    <p className="text-[11px] text-slate-500">{edu.startDate} — {edu.endDate}</p>
                    {edu.gpa && <p className="text-[11px] text-slate-600 font-semibold">{edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-200 pb-1 mb-3" style={{ color: primaryColor }}>
                Certifications
              </h2>
              <div className="space-y-2.5">
                {certifications.map((cert) => (
                  <div key={cert.id} className="text-xs">
                    <p className="font-bold text-slate-900">{cert.name}</p>
                    <p className="text-slate-600 text-[11px]">{cert.issuer} ({cert.issueDate})</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
