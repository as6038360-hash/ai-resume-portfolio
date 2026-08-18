import type { ResumeData } from '../types/resume';

export const sampleResumes: Record<string, ResumeData> = {
  softwareEngineer: {
    id: 'sample-se',
    title: 'Senior Software Engineer Resume',
    personalInfo: {
      fullName: 'Alex Vance',
      jobTitle: 'Senior Full Stack Software Engineer',
      email: 'alex.vance@techdev.io',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      website: 'https://alexvance.dev',
      linkedin: 'linkedin.com/in/alexvance-dev',
      github: 'github.com/alexvance',
      summary: 'Passionate Senior Full Stack Engineer with 6+ years of experience architecting high-throughput microservices, scalable React applications, and cloud-native systems. Spearheaded architecture redelivery that improved core web vitals by 45% and served 2M+ active users.'
    },
    workExperiences: [
      {
        id: 'w1',
        company: 'Vortex Cloud Solutions',
        position: 'Senior Software Engineer',
        location: 'San Francisco, CA',
        startDate: '2022-03',
        endDate: '',
        current: true,
        highlights: [
          'Architected and deployed distributed GraphQL gateway handling 15,000+ RPS with 99.99% availability using TypeScript, Node.js, and Redis.',
          'Engineered real-time data sync engine for collaborative workspace features, cutting server sync latency from 1.2s to under 80ms.',
          'Mentored 8 junior and mid-level engineers, instituting rigid CI/CD automated pipeline testing that reduced production release bugs by 38%.',
          'Optimized database queries and added intelligent multi-tiered caching, reducing AWS RDS operational costs by $4,200/month.'
        ]
      },
      {
        id: 'w2',
        company: 'Nova Interactive Labs',
        position: 'Full Stack Web Developer',
        location: 'Austin, TX',
        startDate: '2019-06',
        endDate: '2022-02',
        current: false,
        highlights: [
          'Developed responsive customer-facing web dashboard using React, TailwindCSS, and Redux Toolkit, increasing user retention by 24%.',
          'Designed modular RESTful APIs using Python/FastAPI and PostgreSQL serving 500k+ daily transactions.',
          'Migrated legacy monolithic application to Docker containerized microservices managed on AWS EKS.'
        ]
      }
    ],
    educations: [
      {
        id: 'e1',
        institution: 'University of California, Berkeley',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science & Engineering',
        location: 'Berkeley, CA',
        startDate: '2015-08',
        endDate: '2019-05',
        gpa: '3.88/4.0',
        highlights: [
          'Dean\'s Honors List for 6 consecutive semesters.',
          'President of the Open Source Developers Guild.'
        ]
      }
    ],
    skillCategories: [
      {
        id: 's1',
        categoryName: 'Languages & Core',
        skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'Go', 'HTML5/CSS3', 'SQL']
      },
      {
        id: 's2',
        categoryName: 'Frameworks & Frontend',
        skills: ['React.js', 'Next.js', 'Node.js', 'Express', 'TailwindCSS', 'GraphQL', 'FastAPI']
      },
      {
        id: 's3',
        categoryName: 'Cloud & Infrastructure',
        skills: ['AWS (Lambda, S3, ECS)', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'CI/CD (GitHub Actions)']
      }
    ],
    projects: [
      {
        id: 'p1',
        name: 'DevFlow - Realtime Code Collaboration Tool',
        description: 'An open-source browser-based IDE allowing simultaneous multi-user pair programming with web assembly compilers.',
        technologies: ['React', 'WebSockets', 'WebAssembly', 'Monaco Editor', 'Node.js'],
        link: 'https://github.com/alexvance/devflow',
        startDate: '2023-01',
        endDate: '2023-06',
        highlights: [
          'Featured on Hacker News top page with 2,400+ GitHub stars.',
          'Implemented conflict-free replicated data types (CRDTs) for seamless sub-5ms collaborative text editing.'
        ]
      }
    ],
    certifications: [
      {
        id: 'c1',
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        issueDate: '2022-11',
        expiryDate: '2025-11',
        credentialUrl: 'https://aws.amazon.com/verification'
      }
    ],
    customSections: [],
    styleSettings: {
      templateId: 'modern-executive',
      fontFamily: 'Inter',
      primaryColor: '#2563eb',
      accentColor: '#1d4ed8',
      fontSize: 'medium',
      spacing: 'normal'
    }
  },

  productManager: {
    id: 'sample-pm',
    title: 'Senior Product Manager Resume',
    personalInfo: {
      fullName: 'Sophia Sterling',
      jobTitle: 'Principal Product Manager - Growth',
      email: 'sophia.sterling@growthpm.com',
      phone: '+1 (555) 987-6543',
      location: 'New York, NY',
      website: 'https://sophiasterling.pm',
      linkedin: 'linkedin.com/in/sophia-sterling-pm',
      github: '',
      summary: 'Data-driven Growth Product Manager with 7+ years of experience scaling SaaS user acquisition, onboarding conversion, and monetization strategies. Track record of delivering $12M+ ARR growth through user-centric A/B experimentation and cross-functional leadership.'
    },
    workExperiences: [
      {
        id: 'w1',
        company: 'SaaSify Inc',
        position: 'Lead Growth Product Manager',
        location: 'New York, NY',
        startDate: '2021-09',
        endDate: '',
        current: true,
        highlights: [
          'Led product growth squad of 12 (engineers, designers, data analysts), driving 42% YoY increase in freemium to paid subscription conversion.',
          'Spearheaded redesign of self-serve checkout funnel, reducing drop-offs by 18% and generating $3.5M in incremental annual revenue.',
          'Championed data analytics platform integration (Mixpanel & Amplitude), standardizing retention cohort tracking across 4 product domains.'
        ]
      },
      {
        id: 'w2',
        company: 'Fintech Pulse',
        position: 'Product Manager',
        location: 'New York, NY',
        startDate: '2018-04',
        endDate: '2021-08',
        current: false,
        highlights: [
          'Launched mobile payments workflow used by 1.5M active monthly users, achieving 4.9/5 star average rating on App Store.',
          'Prioritized product roadmap using RICE framework, balancing customer feedback, executive vision, and technical debt.'
        ]
      }
    ],
    educations: [
      {
        id: 'e1',
        institution: 'Columbia Business School',
        degree: 'Master of Business Administration (MBA)',
        fieldOfStudy: 'Technology Management & Strategy',
        location: 'New York, NY',
        startDate: '2016-08',
        endDate: '2018-05',
        highlights: ['Product Strategy Fellowship Lead']
      }
    ],
    skillCategories: [
      {
        id: 's1',
        categoryName: 'Product & Strategy',
        skills: ['Product Lifecycle', 'Go-To-Market (GTM)', 'A/B Experimentation', 'User Research', 'RICE Prioritization', 'Pricing & Packaging']
      },
      {
        id: 's2',
        categoryName: 'Analytics & Tools',
        skills: ['Mixpanel', 'Amplitude', 'SQL', 'Jira / Confluence', 'Figma', 'Tableau', 'Google Analytics 4']
      }
    ],
    projects: [],
    certifications: [
      {
        id: 'c1',
        name: 'Certified Scrum Product Owner (CSPO)',
        issuer: 'Scrum Alliance',
        issueDate: '2020-05'
      }
    ],
    customSections: [],
    styleSettings: {
      templateId: 'minimalist-modern',
      fontFamily: 'Space Grotesk',
      primaryColor: '#059669',
      accentColor: '#047857',
      fontSize: 'medium',
      spacing: 'normal'
    }
  }
};
