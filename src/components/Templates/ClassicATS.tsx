import React from 'react';
import type { ResumeData } from '../../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ClassicATS: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, workExperiences, educations, skillCategories, styleSettings } = data;

  const fontClass = {
    'Inter': 'font-inter',
    'Roboto': 'font-roboto',
    'Playfair Display': 'font-playfair',
    'Merriweather': 'font-merriweather',
    'Space Grotesk': 'font-space'
  }[styleSettings.fontFamily] || 'font-merriweather';

  return (
    <div className={`bg-white text-black w-full min-h-[1050px] shadow-2xl p-10 rounded-sm ${fontClass} space-y-5 leading-normal`}>
      
      {/* Centered Traditional Header */}
      <div className="text-center space-y-1 border-b border-black pb-3">
        <h1 className="text-2xl font-bold uppercase tracking-wide text-black">{personalInfo.fullName}</h1>
        <p className="text-xs font-bold text-slate-800 uppercase tracking-widest">{personalInfo.jobTitle}</p>
        <div className="text-xs text-slate-800 flex flex-wrap justify-center items-center gap-x-3 gap-y-0.5 pt-0.5">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="space-y-1">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 text-black">
            Professional Summary
          </h2>
          <p className="text-xs text-slate-900 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {workExperiences.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 text-black">
            Work Experience
          </h2>
          <div className="space-y-4">
            {workExperiences.map((exp) => (
              <div key={exp.id} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-black">
                  <span>{exp.company} — {exp.location}</span>
                  <span className="font-mono text-[11px]">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="italic text-slate-800 font-semibold">{exp.position}</div>
                <ul className="list-disc ml-4 space-y-1 text-slate-900 leading-relaxed pt-0.5">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 text-black">
            Education
          </h2>
          <div className="space-y-2">
            {educations.map((edu) => (
              <div key={edu.id} className="text-xs space-y-0.5">
                <div className="flex justify-between font-bold text-black">
                  <span>{edu.institution} — {edu.location}</span>
                  <span className="font-mono text-[11px]">{edu.startDate} – {edu.endDate}</span>
                </div>
                <div className="italic text-slate-800">{edu.degree} in {edu.fieldOfStudy} {edu.gpa ? `(GPA: ${edu.gpa})` : ''}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <div className="space-y-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 text-black">
            Skills & Expertise
          </h2>
          <div className="text-xs space-y-1 text-slate-900">
            {skillCategories.map((cat) => (
              <div key={cat.id}>
                <span className="font-bold">{cat.categoryName}: </span>
                <span>{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
