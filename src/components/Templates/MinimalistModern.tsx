import React from 'react';
import type { ResumeData } from '../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const MinimalistModern: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, workExperiences, educations, skillCategories, styleSettings } = data;

  const fontClass = {
    'Inter': 'font-inter',
    'Roboto': 'font-roboto',
    'Playfair Display': 'font-playfair',
    'Merriweather': 'font-merriweather',
    'Space Grotesk': 'font-space'
  }[styleSettings.fontFamily] || 'font-inter';

  return (
    <div className={`bg-white text-slate-900 w-full min-h-[1050px] shadow-2xl p-10 rounded-sm ${fontClass} space-y-6`}>
      
      {/* Header Minimal */}
      <div className="space-y-2">
        <h1 className="text-3xl font-light tracking-tight text-slate-900">
          <span className="font-bold">{personalInfo.fullName.split(' ')[0]}</span> {personalInfo.fullName.split(' ').slice(1).join(' ')}
        </h1>
        <p className="text-sm font-semibold tracking-widest uppercase text-slate-500">
          {personalInfo.jobTitle}
        </p>

        {/* Contact details separated by bullet dots */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pt-1">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <><span>•</span><span>{personalInfo.phone}</span></>}
          {personalInfo.location && <><span>•</span><span>{personalInfo.location}</span></>}
          {personalInfo.linkedin && <><span>•</span><span>{personalInfo.linkedin}</span></>}
          {personalInfo.github && <><span>•</span><span>{personalInfo.github}</span></>}
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Summary */}
      {personalInfo.summary && (
        <div className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">About</h2>
          <p className="text-xs text-slate-700 leading-relaxed font-normal">{personalInfo.summary}</p>
        </div>
      )}

      {/* Work Experience */}
      {workExperiences.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Experience</h2>
          <div className="space-y-5">
            {workExperiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold text-slate-900">{exp.position} <span className="font-normal text-slate-500">at</span> {exp.company}</h3>
                  <span className="text-[11px] font-mono text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                {exp.location && <p className="text-[11px] text-slate-500 font-medium">{exp.location}</p>}
                <ul className="list-disc list-outside ml-3.5 text-xs text-slate-700 space-y-1 pt-1 leading-relaxed">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Skills & Competencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {skillCategories.map((cat) => (
              <div key={cat.id}>
                <span className="font-bold text-slate-800">{cat.categoryName}: </span>
                <span className="text-slate-600">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Education</h2>
          <div className="space-y-2 text-xs">
            {educations.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</span>
                  <span className="text-slate-500"> — {edu.institution}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
