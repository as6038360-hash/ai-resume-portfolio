import type { ResumeData, ATSAnalysis } from '../types/resume';

const STRONG_ACTION_VERBS = [
  'architected', 'spearheaded', 'engineered', 'pioneered', 'orchestrated',
  'accelerated', 'optimized', 'transformed', 'delivered', 'streamlined',
  'overhauled', 'launched', 'designed', 'developed', 'led', 'managed',
  'built', 'created', 'implemented', 'directed', 'increased', 'reduced'
];

export const calculateATSScore = (resume: ResumeData): ATSAnalysis => {
  let score = 0;
  const suggestions: ATSAnalysis['suggestions'] = [];

  // 1. Contact Info Completeness (Max 15 points)
  let contactScore = 0;
  const { fullName, email, phone, location, linkedin } = resume.personalInfo;
  if (fullName.trim()) contactScore += 3;
  if (email.trim() && email.includes('@')) contactScore += 4;
  if (phone.trim()) contactScore += 3;
  if (location.trim()) contactScore += 3;
  if (linkedin.trim()) contactScore += 2;

  if (contactScore < 12) {
    suggestions.push({
      type: 'critical',
      message: 'Missing key contact information (ensure email, phone, location, and LinkedIn are added).',
      action: 'Update Personal Info'
    });
  } else {
    suggestions.push({
      type: 'good',
      message: 'Contact details are complete and ATS-friendly.'
    });
  }
  score += contactScore;

  // 2. Summary Check (Max 10 points)
  const summaryText = resume.personalInfo.summary.trim();
  const summaryWords = summaryText ? summaryText.split(/\s+/).length : 0;
  if (summaryWords >= 25 && summaryWords <= 80) {
    score += 10;
    suggestions.push({
      type: 'good',
      message: `Professional summary length is optimal (${summaryWords} words).`
    });
  } else if (summaryWords > 0) {
    score += 5;
    suggestions.push({
      type: 'warning',
      message: `Summary is ${summaryWords < 25 ? 'too short' : 'too long'}. Aim for 30–60 impactful words.`,
      action: 'Use AI Summary Generator'
    });
  } else {
    suggestions.push({
      type: 'critical',
      message: 'No professional summary found. Adding a strong summary improves recruiter search matches.',
      action: 'Generate AI Summary'
    });
  }

  // 3. Work Experience & Bullet Analysis (Max 35 points)
  let actionVerbCount = 0;
  let metricCount = 0;
  let totalBullets = 0;
  let totalWords = summaryWords;

  resume.workExperiences.forEach(exp => {
    exp.highlights.forEach(bullet => {
      totalBullets++;
      const words = bullet.split(/\s+/);
      totalWords += words.length;

      // Check action verbs
      const firstWord = words[0]?.toLowerCase().replace(/[^a-z]/g, '');
      if (STRONG_ACTION_VERBS.includes(firstWord)) {
        actionVerbCount++;
      }

      // Check metrics (%, $, numbers like 10k, 5+, etc)
      if (/(\d+%\b|\$\d+|\b\d+\s*k\b|\b\d+\+\b|\b\d+\b)/i.test(bullet)) {
        metricCount++;
      }
    });
  });

  const actionVerbScore = totalBullets > 0 ? Math.min(15, Math.round((actionVerbCount / totalBullets) * 15)) : 0;
  const metricsScore = totalBullets > 0 ? Math.min(20, Math.round((metricCount / totalBullets) * 20)) : 0;

  score += actionVerbScore + metricsScore;

  if (actionVerbScore < 10) {
    suggestions.push({
      type: 'warning',
      message: 'Start bullet points with powerful active verbs (e.g. Spearheaded, Engineered, Accelerated).',
      action: 'Use AI Bullet Enhancer'
    });
  }

  if (metricsScore < 12) {
    suggestions.push({
      type: 'critical',
      message: 'Include quantifiable results (e.g., %, $, numbers, time saved) in your work achievements.',
      action: 'Enhance with Metrics'
    });
  }

  // 4. Skills & Categories (Max 15 points)
  const totalSkills = resume.skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  if (totalSkills >= 8) {
    score += 15;
    suggestions.push({
      type: 'good',
      message: `Solid skill inventory with ${totalSkills} keywords listed.`
    });
  } else if (totalSkills > 0) {
    score += 8;
    suggestions.push({
      type: 'warning',
      message: `Only ${totalSkills} skills listed. Add more relevant technical & industry skills.`,
      action: 'Get AI Skill Suggestions'
    });
  } else {
    suggestions.push({
      type: 'critical',
      message: 'No skills added yet. ATS algorithms heavily filter candidates by skills keyword count.'
    });
  }

  // 5. Job Description Keyword Matching (Max 25 points)
  let keywordMatchScore = 0;
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  if (resume.targetJobDescription && resume.targetJobDescription.trim().length > 30) {
    const jdText = resume.targetJobDescription.toLowerCase();
    // Extract candidate full text
    const resumeFullText = [
      resume.personalInfo.summary,
      ...resume.workExperiences.flatMap(e => e.highlights),
      ...resume.skillCategories.flatMap(s => s.skills),
      ...resume.projects.map(p => p.description)
    ].join(' ').toLowerCase();

    // Extract potential job keywords
    const rawTokens = jdText.match(/\b[a-z0-9+#.#-]{3,}\b/g) || [];
    const uniqueTokens = Array.from(new Set(rawTokens)).filter(token => 
      !['the', 'and', 'with', 'for', 'that', 'this', 'have', 'from', 'you', 'will', 'are', 'our', 'team', 'work', 'experience', 'years'].includes(token)
    );

    uniqueTokens.slice(0, 20).forEach(keyword => {
      if (resumeFullText.includes(keyword)) {
        matchedKeywords.push(keyword);
      } else {
        missingKeywords.push(keyword);
      }
    });

    const matchRatio = matchedKeywords.length / (matchedKeywords.length + missingKeywords.length || 1);
    keywordMatchScore = Math.round(matchRatio * 25);
    score += keywordMatchScore;

    if (missingKeywords.length > 0) {
      suggestions.push({
        type: missingKeywords.length > 6 ? 'critical' : 'warning',
        message: `Job Matcher: Found ${missingKeywords.length} missing keywords from the target job description.`,
        action: 'Review Missing Keywords'
      });
    }
  } else {
    // Default points if no JD provided
    score += 15;
    suggestions.push({
      type: 'warning',
      message: 'Paste a Target Job Description in ATS Scanner to test real-time keyword matching score.'
    });
  }

  const finalScore = Math.min(100, Math.max(10, score));

  return {
    overallScore: finalScore,
    wordCount: totalWords,
    actionVerbScore,
    metricsScore,
    keywordMatchScore,
    contactScore,
    matchedKeywords,
    missingKeywords,
    suggestions
  };
};
