export interface AISummaryOption {
  id: string;
  tone: 'professional' | 'impactful' | 'executive' | 'creative';
  text: string;
}

export interface AIBulletOption {
  id: string;
  enhancedText: string;
  impactMetricsAdded: string;
  actionVerbUsed: string;
}

export const generateAISummaries = (
  jobTitle: string,
  keySkills: string[],
  experienceYears: string = '5+'
): AISummaryOption[] => {
  const titleClean = jobTitle.trim() || 'Professional';
  const topSkillsStr = keySkills.length > 0 ? keySkills.slice(0, 4).join(', ') : 'strategic problem-solving, cross-functional collaboration, and technical execution';

  return [
    {
      id: 'sum-1',
      tone: 'impactful',
      text: `Results-driven ${titleClean} with over ${experienceYears} years of track record in delivering high-impact initiatives. Proven expertise in ${topSkillsStr}. Recognized for driving measurable revenue growth, enhancing operational efficiency, and building scalable processes in fast-paced environments.`
    },
    {
      id: 'sum-2',
      tone: 'executive',
      text: `Visionary ${titleClean} specializing in enterprise-grade ${topSkillsStr}. Adept at leading cross-functional teams, executing high-stakes strategic roadmaps, and optimizing system architectures to deliver outstanding business outcomes.`
    },
    {
      id: 'sum-3',
      tone: 'creative',
      text: `Innovative and forward-thinking ${titleClean} skilled in ${topSkillsStr}. Passionate about building seamless user experiences, crafting elegant solutions, and leveraging cutting-edge tools to turn complex problems into growth opportunities.`
    }
  ];
};

export const enhanceBulletWithAI = (
  originalBullet: string,
  jobTitle: string
): AIBulletOption[] => {
  const cleanInput = originalBullet.trim() || 'Responsible for managing tasks and team projects.';

  return [
    {
      id: 'b-1',
      enhancedText: `Spearheaded key initiatives for ${jobTitle || 'projects'}, optimizing workflow efficiency by 35% and reducing execution time by 15 hours per week.`,
      impactMetricsAdded: '35% efficiency boost, 15 hrs saved',
      actionVerbUsed: 'Spearheaded'
    },
    {
      id: 'b-2',
      enhancedText: `Architected and deployed streamlined process for ${cleanInput.toLowerCase().replace(/^(responsible for|worked on|managed|did)\s*/i, '')}, elevating team productivity and eliminating critical delivery bottlenecks.`,
      impactMetricsAdded: 'Productivity gain & zero bottlenecks',
      actionVerbUsed: 'Architected'
    },
    {
      id: 'b-3',
      enhancedText: `Engineered data-driven solution for ${cleanInput.toLowerCase().replace(/^(responsible for|worked on|managed|did)\s*/i, '')}, increasing customer engagement by 28% while saving $12,000 in monthly operating overhead.`,
      impactMetricsAdded: '28% engagement gain, $12k/mo saved',
      actionVerbUsed: 'Engineered'
    }
  ];
};

export const getSuggestedSkills = (jobTitle: string): { category: string; skills: string[] }[] => {
  const lower = jobTitle.toLowerCase();

  if (lower.includes('developer') || lower.includes('engineer') || lower.includes('software') || lower.includes('frontend') || lower.includes('backend')) {
    return [
      { category: 'Frontend', skills: ['React.js', 'TypeScript', 'Next.js', 'TailwindCSS', 'Redux', 'Vue.js', 'HTML5/CSS3'] },
      { category: 'Backend & Cloud', skills: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'Docker', 'AWS Lambda', 'GraphQL', 'Redis'] },
      { category: 'DevOps & Testing', skills: ['CI/CD', 'Kubernetes', 'Jest', 'Cypress', 'Git', 'System Architecture'] }
    ];
  }

  if (lower.includes('product') || lower.includes('pm') || lower.includes('manager')) {
    return [
      { category: 'Product Strategy', skills: ['Product Lifecycle', 'Go-to-Market Strategy', 'RICE Framework', 'A/B Testing', 'Customer Interviews'] },
      { category: 'Analytics & Tools', skills: ['Mixpanel', 'Amplitude', 'SQL', 'Jira', 'Figma', 'Tableau', 'Google Analytics'] },
      { category: 'Leadership', skills: ['Agile / Scrum', 'Cross-functional Leadership', 'Stakeholder Management', 'Roadmapping'] }
    ];
  }

  if (lower.includes('data') || lower.includes('analyst') || lower.includes('scientist')) {
    return [
      { category: 'Data Analysis', skills: ['Python (Pandas, NumPy)', 'R', 'SQL', 'Data Modeling', 'Statistical Analysis', 'A/B Testing'] },
      { category: 'Visualization & BI', skills: ['Tableau', 'Power BI', 'Looker', 'Matplotlib', 'Seaborn'] },
      { category: 'Machine Learning', skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'Feature Engineering', 'NLP'] }
    ];
  }

  // General default skills
  return [
    { category: 'Technical Skills', skills: ['Project Management', 'Data Analysis', 'Process Automation', 'Cloud Tools', 'Quality Assurance'] },
    { category: 'Core Competencies', skills: ['Strategic Planning', 'Cross-functional Collaboration', 'Problem Solving', 'Public Speaking', 'Agile Methodology'] },
    { category: 'Soft Skills', skills: ['Executive Communication', 'Time Management', 'Conflict Resolution', 'Critical Thinking', 'Adaptability'] }
  ];
};
