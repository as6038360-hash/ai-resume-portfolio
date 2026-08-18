import React from 'react';
import type { ResumeData } from '../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const CreativeProfessional: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, workExperiences, educations, skillCategories, styleSettings } = data;
  const primaryColor = styleSettings.primaryColor || '#6366f1';

  const fontClass = {
    'Inter': 'font-inter',
    'Roboto': 'font-roboto',
    'Playfair Display': 'font-playfair',
    'Merriweather': 'font-merriweather',
    'Space Grotesk': 'font-space'
  }[styleSettings.fontFamily] || 'font-inter';

  return (
    <div className={`bg-white text-slate-900 w-full min-h-[1050px] shadow-2xl p-0 rounded-sm ${fontClass} overflow-hidden`}>
      
      {/* Banner Header */}
      <div className="px-8 py-8 text-white space-y-2" style={{ backgroundColor: primaryColor }}>
        <h1 className="text-3xl font-extrabold tracking-tight">{personalInfo.fullName}</h1>
        <p className="text-sm font-semibold tracking-wider uppercase opacity-90">{personalInfo.jobTitle}</p>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs opacity-85 pt-2">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="bg-slate-50 border-l-4 p-4 rounded-r-lg" style={{ borderColor: primaryColor }}>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">{personalInfo.summary}</p>
          </div>
        )}

        {/* Grid Body */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Main Left column */}
          <div className="col-span-8 space-y-6">
            {workExperiences.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {workExperiences.map((exp) => (
                    <div key={exp.id} className="space-y-1 text-xs">
                      <div className="flex items-baseline justify-between font-bold text-slate-900">
                        <span className="text-sm">{exp.position}</span>
                        <span className="text-[11px] font-mono text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-600">{exp.company} {exp.location ? `(${exp.location})` : ''}</div>
                      <ul className="list-disc ml-3.5 space-y-1 text-slate-700 pt-1 leading-relaxed">
                        {exp.highlights.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Skill badges & Education */}
          <div className="col-span-4 space-y-6">
            {skillCategories.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                  Skills
                </h2>
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1.5">
                    <h3 className="text-xs font-bold text-slate-700">{cat.categoryName}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {educations.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                  Education
                </h2>
                {educations.map((edu) => (
                  <div key={edu.id} className="text-xs space-y-0.5">
                    <p className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</p>
                    <p className="text-slate-600">{edu.institution}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{edu.startDate} – {edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
