import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { PersonalInfoForm } from './components/FormEditor/PersonalInfoForm';
import { WorkExperienceForm } from './components/FormEditor/WorkExperienceForm';
import { EducationForm } from './components/FormEditor/EducationForm';
import { SkillsForm } from './components/FormEditor/SkillsForm';
import { ProjectsForm } from './components/FormEditor/ProjectsForm';
import { CertificationsForm } from './components/FormEditor/CertificationsForm';
import { ResumePreview } from './components/Preview/ResumePreview';
import { ATSBar } from './components/ATSBar';

import { AISummaryModal } from './components/AITools/AISummaryModal';
import { AIBulletEnhancerModal } from './components/AITools/AIBulletEnhancerModal';
import { ATSScannerModal } from './components/AITools/ATSScannerModal';
import { AISkillModal } from './components/AITools/AISkillModal';

import type { ResumeData } from './types/resume';
import { sampleResumes } from './utils/sampleData';
import { calculateATSScore } from './utils/atsScorer';
import { User, Briefcase, GraduationCap, Cpu, FolderGit2, Award } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'ai_resume_builder_data_v1';

export function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return sampleResumes.softwareEngineer;
  });

  const [activeTab, setActiveTab] = useState<'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications'>('personal');

  // Modal States
  const [isAISummaryOpen, setIsAISummaryOpen] = useState(false);
  const [isAIBulletOpen, setIsAIBulletOpen] = useState(false);
  const [isATSScannerOpen, setIsATSScannerOpen] = useState(false);
  const [isAISkillsOpen, setIsAISkillsOpen] = useState(false);

  // Active Bullet Enhancer context
  const [bulletEnhanceContext, setBulletEnhanceContext] = useState<{ initialText: string; expId: string; bulletIdx: number } | null>(null);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resumeData));
  }, [resumeData]);

  // Calculate ATS Score
  const atsAnalysis = calculateATSScore(resumeData);

  // Trigger celebration confetti when ATS score is high
  useEffect(() => {
    if (atsAnalysis.overallScore >= 85) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, [atsAnalysis.overallScore]);

  const handleUpdateJobDescription = (jdText: string) => {
    setResumeData(prev => ({ ...prev, targetJobDescription: jdText }));
  };

  const handleAddMissingSkill = (skillName: string) => {
    setResumeData(prev => {
      const cats = [...prev.skillCategories];
      if (cats.length === 0) {
        cats.push({ id: 'cat-auto', categoryName: 'Technical Skills', skills: [skillName] });
      } else {
        if (!cats[0].skills.includes(skillName)) {
          cats[0] = { ...cats[0], skills: [...cats[0].skills, skillName] };
        }
      }
      return { ...prev, skillCategories: cats };
    });
  };

  const handleApplyAISkills = (categoryName: string, skills: string[]) => {
    setResumeData(prev => {
      const existingCatIdx = prev.skillCategories.findIndex(c => c.categoryName.toLowerCase() === categoryName.toLowerCase());
      let newCats = [...prev.skillCategories];

      if (existingCatIdx >= 0) {
        const catSkills = new Set([...newCats[existingCatIdx].skills, ...skills]);
        newCats[existingCatIdx] = { ...newCats[existingCatIdx], skills: Array.from(catSkills) };
      } else {
        newCats.push({ id: 'cat-' + Date.now(), categoryName, skills });
      }

      return { ...prev, skillCategories: newCats };
    });
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Header */}
      <Header
        resumeData={resumeData}
        onUpdateResume={setResumeData}
        atsScore={atsAnalysis.overallScore}
        onOpenATSScanner={() => setIsATSScannerOpen(true)}
        onPrintPDF={handlePrintPDF}
      />

      {/* Main App Layout */}
      <main className="flex-1 max-w-[1700px] w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Editor & Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col no-print">
          
          {/* Navigation Tabs */}
          <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('personal')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'personal' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Info</span>
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'experience' ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Experience</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'education' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'skills' ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Skills</span>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'projects' ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Projects</span>
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`flex-1 min-w-[70px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'certifications' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Certs</span>
            </button>
          </div>

          {/* Active Tab Form Container */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 max-h-[680px] overflow-y-auto">
            {activeTab === 'personal' && (
              <PersonalInfoForm
                data={resumeData.personalInfo}
                onChange={(personalInfo) => setResumeData(prev => ({ ...prev, personalInfo }))}
                onOpenAISummary={() => setIsAISummaryOpen(true)}
              />
            )}

            {activeTab === 'experience' && (
              <WorkExperienceForm
                experiences={resumeData.workExperiences}
                onChange={(workExperiences) => setResumeData(prev => ({ ...prev, workExperiences }))}
                onOpenBulletEnhancer={(initialText, ctx) => {
                  setBulletEnhanceContext({ initialText, ...ctx });
                  setIsAIBulletOpen(true);
                }}
              />
            )}

            {activeTab === 'education' && (
              <EducationForm
                educations={resumeData.educations}
                onChange={(educations) => setResumeData(prev => ({ ...prev, educations }))}
              />
            )}

            {activeTab === 'skills' && (
              <SkillsForm
                skillCategories={resumeData.skillCategories}
                onChange={(skillCategories) => setResumeData(prev => ({ ...prev, skillCategories }))}
                onOpenAISkillModal={() => setIsAISkillsOpen(true)}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsForm
                projects={resumeData.projects}
                onChange={(projects) => setResumeData(prev => ({ ...prev, projects }))}
              />
            )}

            {activeTab === 'certifications' && (
              <CertificationsForm
                certifications={resumeData.certifications}
                onChange={(certifications) => setResumeData(prev => ({ ...prev, certifications }))}
              />
            )}
          </div>

          {/* Live ATS Auditor Widget */}
          <ATSBar
            analysis={atsAnalysis}
            onOpenATSScanner={() => setIsATSScannerOpen(true)}
            onOpenAISummary={() => setIsAISummaryOpen(true)}
            onOpenAISkills={() => setIsAISkillsOpen(true)}
          />

        </div>

        {/* Right Column: Live Resume Preview (7 cols) */}
        <div className="lg:col-span-7 flex flex-col min-h-[750px]">
          <ResumePreview
            data={resumeData}
            onUpdateStyle={(styleUpdates) => setResumeData(prev => ({
              ...prev,
              styleSettings: { ...prev.styleSettings, ...styleUpdates }
            }))}
          />
        </div>

      </main>

      {/* AI Modals */}
      <AISummaryModal
        isOpen={isAISummaryOpen}
        onClose={() => setIsAISummaryOpen(false)}
        jobTitle={resumeData.personalInfo.jobTitle}
        skills={resumeData.skillCategories.flatMap(c => c.skills)}
        onApplySummary={(summaryText) => {
          setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, summary: summaryText }
          }));
        }}
      />

      {isAIBulletOpen && bulletEnhanceContext && (
        <AIBulletEnhancerModal
          isOpen={isAIBulletOpen}
          onClose={() => setIsAIBulletOpen(false)}
          initialText={bulletEnhanceContext.initialText}
          jobTitle={resumeData.personalInfo.jobTitle}
          onApplyBullet={(enhancedText) => {
            const { expId, bulletIdx } = bulletEnhanceContext;
            setResumeData(prev => ({
              ...prev,
              workExperiences: prev.workExperiences.map(e => {
                if (e.id === expId) {
                  const newHighlights = [...e.highlights];
                  newHighlights[bulletIdx] = enhancedText;
                  return { ...e, highlights: newHighlights };
                }
                return e;
              })
            }));
          }}
        />
      )}

      <ATSScannerModal
        isOpen={isATSScannerOpen}
        onClose={() => setIsATSScannerOpen(false)}
        resumeData={resumeData}
        atsAnalysis={atsAnalysis}
        onUpdateJobDescription={handleUpdateJobDescription}
        onAddMissingSkill={handleAddMissingSkill}
      />

      <AISkillModal
        isOpen={isAISkillsOpen}
        onClose={() => setIsAISkillsOpen(false)}
        jobTitle={resumeData.personalInfo.jobTitle}
        existingSkills={resumeData.skillCategories.flatMap(c => c.skills)}
        onAddSkills={handleApplyAISkills}
      />

    </div>
  );
}

export default App;
