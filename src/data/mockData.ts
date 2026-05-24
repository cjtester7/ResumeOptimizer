import { CategoryGuidance, ResumeData, SavedDraft, CategoryType } from '../types';

export const CATEGORIES: CategoryGuidance[] = [
  {
    id: 'high-school',
    label: 'High School Student',
    description: 'Focus on projects, volunteer work, clubs, electives, and leadership traits.',
    tone: 'Earnest, energetic, and development-oriented',
    tips: [
      'Highlight GPA of 3.5 or higher, honors courses, or sports leadership.',
      'Group work, school club offices, and baby-sitting show excellent responsibility.',
      'Focus on transferrable soft skills like communication, diligence, and cooperation.'
    ],
    examples: [
      {
        role: 'Club Secretary',
        bulletBefore: 'Helped out with our school chess club.',
        bulletAfter: 'Coordinated weekly agendas and recorded attendance profiles for a 35-member school Chess League, boosting attendance by 15%.',
        explanation: 'Replaced vague verbs with action words and quantified results.'
      },
      {
        role: 'Lawn Service Assistant',
        bulletBefore: 'Mowed lawns over the summer break.',
        bulletAfter: 'Managed a seasonal lawn care routine for 12 regular client properties while ensuring 100% on-time completion and tool safety.',
        explanation: 'Reframed simple physical labor as reliable client and task management.'
      }
    ]
  },
  {
    id: 'college',
    label: 'College Student or Grad',
    description: 'Highlight academic achievements, internships, capstone projects, and campus leadership.',
    tone: 'Professional, technical, and ambitious',
    tips: [
      'Structure technical skills, frameworks, or tools in a prominent area.',
      'Treat school group projects like workplace experience if relevant to your study.',
      'Use keywords from target internships to get past modern ATS scanners.'
    ],
    examples: [
      {
        role: 'Senior Project Lead',
        bulletBefore: 'Designed an app for my class project.',
        bulletAfter: 'Architected and implemented a full-stack CRUD application using React and Node.js, delivering on schedule under mock Agile timelines.',
        explanation: 'Uses professional industry standards (Agile, Web Stack, Architecture).'
      },
      {
        role: 'Math Tutor',
        bulletBefore: 'Tutored other college students in algebra.',
        bulletAfter: 'Formulated tailored study guides for 8+ regular algebra students, raising average exam performance by one full letter grade.',
        explanation: 'Emphasizes quantitative achievements rather than passive tasks.'
      }
    ]
  },
  {
    id: 'service',
    label: 'Service Worker',
    description: 'Focus on reliability, teamwork, speed, positive customer service, and cash handling accuracy.',
    tone: 'Dependable, efficient, and customer-focused',
    tips: [
      'Quantify the size of operations (e.g. handled $2,000+ daily in transactions).',
      'Accentuate conflict-resolution skills, punctuality, and inventory responsibilities.',
      'Detail safety compliance and high-pace multitasking capabilities.'
    ],
    examples: [
      {
        role: 'Barista / Cashier',
        bulletBefore: 'Took orders and made drinks.',
        bulletAfter: 'Operated POS terminal managing $1,500+ daily volume while serving up to 80 customers hourly with 100% register accuracy.',
        explanation: 'Quantifies pace, revenue handled, and exact precision metrics.'
      },
      {
        role: 'Retail Associate',
        bulletBefore: 'Put clothes on hangers and organized the floor.',
        bulletAfter: 'Executed merchandise rotation protocols and resolved custom request inquiries, maintaining high compliance scores.',
        explanation: 'Upscales standard labor into customer service excellence and compliance.'
      }
    ]
  },
  {
    id: 'office',
    label: 'Office Professional',
    description: 'Emphasize executive support, scheduling, analytics, workflow and systems, and organizational projects.',
    tone: 'Polished, highly organized, and strategic',
    tips: [
      'Demonstrate mastery of productivity suites, CRM tools, or accounting software.',
      'Incorporate administrative flow, communication efficiency, and digital assets preservation.',
      'Showcase your capability to save company resources or automate routine labor.'
    ],
    examples: [
      {
        role: 'Administrative Assistant',
        bulletBefore: 'Answered phone and scheduled meetings.',
        bulletAfter: 'Directed multi-line digital phone switchboards and synchronized executive schedules across 3 active timezones.',
        explanation: 'Frame tasks as systems management and global coordination.'
      },
      {
        role: 'Operations Analyst',
        bulletBefore: 'Looked at sales sheets and made reports.',
        bulletAfter: 'Modeled financial performance indicators on Excel, identifying $12K in annual savings from vendor supply redundancies.',
        explanation: 'Frames basic spreadsheets into cost-saving, bottom-line-driving actions.'
      }
    ]
  },
  {
    id: 'career-changer',
    label: 'Career Changer',
    description: 'Leverage highly transferrable competencies, stakeholder relations, and quick-pivot capability.',
    tone: 'Adaptable, resilient, and multi-disciplinary',
    tips: [
      'Construct a functional hybrid resume layout that elevates skills over chronology.',
      'Explain how your previous industry expertise gives you a unique, competitive lens.',
      'Demonstrate rapid upskilling with certificates, courses, and bootcamp projects.'
    ],
    examples: [
      {
        role: 'Transitioning Teacher to Customer Success Consultant',
        bulletBefore: 'Graded student homework and spoke to parents.',
        bulletAfter: 'Managed custom learning deliverables for 120 clients, translating complex progression data into strategic growth conversations.',
        explanation: 'Frames student management directly as client-success portfolio management.'
      },
      {
        role: 'Transitioning Chef to IT Professional',
        bulletBefore: 'Made food in a hot, busy kitchen and checked inventory.',
        bulletAfter: 'Orchestrated high-pressure line deployment under strict timelines while diagnosing systemic kitchen-hardware bottlenecks.',
        explanation: 'Highlights troubleshooting speed, coordination, and critical thinking.'
      }
    ]
  },
  {
    id: 'esl',
    label: 'Foreign-born (ESL Profile)',
    description: 'Prioritize absolute grammatical clarity, clean prose, multicultural communication, and multilingual assets.',
    tone: 'Fluent, precise, international, and articulate',
    tips: [
      'Explicitly declare all language fluencies and international context benefits.',
      'Avoid regional slang or overly complicated idioms to prevent misunderstandings.',
      'Use the AI corrector to replace weak passive verbs with strong standard English action verbs.'
    ],
    examples: [
      {
        role: 'Import Specialist',
        bulletBefore: 'Did communication with oversea offices and translate mail.',
        bulletAfter: 'Facilitated cross-border transaction communications and translated technical specification logs for 6 primary suppliers.',
        explanation: 'Corrects tense inconsistencies, adds industry terms, and refines phrasing.'
      },
      {
        role: 'Project Coordinator',
        bulletBefore: 'I was in charge of managing project timelines there.',
        bulletAfter: 'Directed strategic project progression milestones, keeping key stakeholders aligned on deliverables.',
        explanation: 'Removes first-person pronouns (I) and optimizes passive phrasing.'
      }
    ]
  }
];

export const EMPTY_RESUME: ResumeData = {
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    professionalSummary: ''
  },
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  volunteer: [],
  languages: [],
  achievements: [],
  references: []
};

// Seed Category-Specific Tailored Templates
export const CATEGORY_TEMPLATES: Record<CategoryType, ResumeData> = {
  'high-school': {
    personalInfo: {
      name: 'Alex Johnson',
      email: 'alex.j@school.com',
      phone: '(555) 123-4567',
      location: 'Austin, TX',
      website: '',
      linkedin: 'linkedin.com/in/alexj',
      professionalSummary: 'High-performing high school student with a 3.8 GPA and proven leadership abilities in academic and volunteer settings. Seeking to apply strong organization and communication skills to a summer internship.'
    },
    experience: [
      {
        id: 'hs-e1',
        company: 'Austin Youth Soccer League',
        role: 'Assistant Coach & Coordinator',
        startDate: '2025-09-01',
        endDate: 'Present',
        description: 'Organized and supervised weekly practice sessions for 15+ youth players.\nCommunicated schedules and field assignment notices to parents and program coordinators.',
        isCurrent: true
      }
    ],
    education: [
      {
        id: 'hs-ed1',
        school: 'Austin Central High School',
        degree: 'High School Diploma (Candidate)',
        fieldOfStudy: 'General Studies, Honors Program',
        startDate: '2022-09-01',
        endDate: '2026-06-01',
        location: 'Austin, TX'
      }
    ],
    skills: ['Team Leadership', 'Public Speaking', 'Google Workspace', 'Event Organization', 'Punctuality'],
    certifications: [
      {
        id: 'hs-c1',
        name: 'First Aid & CPR Certification',
        issuer: 'American Red Cross',
        date: '2025-04-10'
      }
    ],
    volunteer: [
      {
        id: 'hs-v1',
        organization: 'Central Food Bank',
        role: 'Shed Volunteer Leader',
        description: 'Guided a team of 8 volunteers in boxing and sorting over 2,000 lbs of canned goods, ensuring safety.'
      }
    ],
    languages: [
      {
        id: 'hs-l1',
        name: 'English',
        proficiency: 'Native'
      },
      {
        id: 'hs-l2',
        name: 'Spanish',
        proficiency: 'Beginner'
      }
    ],
    achievements: [
      'President of the School Interactive Gaming and Coding Club',
      'Honor Roll member for 6 consecutive semesters'
    ],
    references: [
      {
        id: 'hs-r1',
        name: 'Coach Marcus Miller',
        relationship: 'League Coordinator / Coach Mentor',
        contact: 'marcus@ayleague.org'
      }
    ]
  },
  'college': {
    personalInfo: {
      name: 'Sarah Chen',
      email: 'sarah.chen@university.edu',
      phone: '(555) 987-6543',
      location: 'Boston, MA',
      website: 'github.com/sarahchen',
      linkedin: 'linkedin.com/in/sarahchen-dev',
      professionalSummary: 'Motivated Computer Science undergraduate seeking a challenging software engineering role. Enthusiastic about full-stack development, modern web architectures, and collaborative team environments.'
    },
    experience: [
      {
        id: 'col-e1',
        company: 'Apex Code Solutions',
        role: 'Software Engineer Intern',
        startDate: '2025-06-01',
        endDate: '2025-08-31',
        description: 'Engineered RESTful API endpoints using Node.js and Express, improving server latency by 12%.\nSpearheaded a reactive dashboard using React, React-Query, and TailwindCSS for real-time internal service analytics.',
        isCurrent: false
      }
    ],
    education: [
      {
        id: 'col-ed1',
        school: 'Boston University',
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'Computer Science (GPA: 3.7)',
        startDate: '2022-09-01',
        endDate: '2026-05-15',
        location: 'Boston, MA'
      }
    ],
    skills: ['TypeScript', 'React.js', 'Node.js', 'PostgreSQL', 'Docker', 'Agile/Scrum', 'Git'],
    certifications: [
      {
        id: 'col-c1',
        name: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: '2025-11-20'
      }
    ],
    volunteer: [
      {
        id: 'col-v1',
        organization: 'HackHarvard organizers',
        role: 'Technical Mentor',
        description: 'Provided architecture feedback and debugging assistance to 40+ student developers over a 36-hour hackathon.'
      }
    ],
    languages: [
      {
        id: 'col-l1',
        name: 'English',
        proficiency: 'Native'
      },
      {
        id: 'col-l2',
        name: 'Mandarin',
        proficiency: 'Fluent'
      }
    ],
    achievements: [
      '1st Place Winner - University Inter-Collegiate Coding Finals (2025)',
      'Recipient of the Academic Merit Scholarship for STEM'
    ],
    references: []
  },
  'service': {
    personalInfo: {
      name: 'David Torres',
      email: 'david.torres@gmail.com',
      phone: '(555) 444-9988',
      location: 'Miami, FL',
      website: '',
      linkedin: '',
      professionalSummary: 'Reliable and customer-oriented Service Supervisor with 4+ years of experience in fast-paced environments. Dedicated to maximizing customer satisfaction, managing supply chains, and training team members.'
    },
    experience: [
      {
        id: 'ser-e1',
        company: 'Coastal Bistro & Cafe',
        role: 'Assistant Front-of-House Manager',
        startDate: '2023-01-15',
        endDate: 'Present',
        description: 'Supervise floor staffing of up to 12 servers and hosts in peak shifts, boosting service speed metrics by 18%.\nHandle end-of-day register balancing matching $3,500+ daily store balances with zero reconciliation discrepancy.\nImplement sanitation checklists reducing compliance audit preparation times from hours to 20 minutes.',
        isCurrent: true
      }
    ],
    education: [
      {
        id: 'ser-ed1',
        school: 'Miami Dade College',
        degree: 'Associate of Arts (A.A.)',
        fieldOfStudy: 'Hospitality & Tourism Management',
        startDate: '2020-09-01',
        endDate: '2022-06-01',
        location: 'Miami, FL'
      }
    ],
    skills: ['Staff Scheduling', 'POS Software', 'Conflict Resolution', 'Inventory Control', 'Sanitation Safety', 'Cross-functional Coordination'],
    certifications: [
      {
        id: 'ser-c1',
        name: 'ServSafe Manager Food Safety',
        issuer: 'National Restaurant Association',
        date: '2024-03-12'
      }
    ],
    volunteer: [],
    languages: [
      {
        id: 'ser-l1',
        name: 'English',
        proficiency: 'Fluent'
      },
      {
        id: 'ser-l2',
        name: 'Spanish',
        proficiency: 'Fluent'
      }
    ],
    achievements: [
      'Voted "Employee of the Quarter" twice at Coastal Bistro'
    ],
    references: []
  },
  'office': {
    personalInfo: {
      name: 'Emily Henderson',
      email: 'emily.henderson@corporate.com',
      phone: '(555) 888-2233',
      location: 'Seattle, WA',
      website: '',
      linkedin: 'linkedin.com/in/emily-henderson-office',
      professionalSummary: 'Executive Assistant and Office Operations Coordinator with 6+ years of experience streamlining administrative workflows, syncing executive schedules, and managing vendor budgets of up to $100K.'
    },
    experience: [
      {
        id: 'off-e1',
        company: 'Summit Enterprise Holdings',
        role: 'Office Operations Manager',
        startDate: '2022-10-01',
        endDate: 'Present',
        description: 'Pivoted office supplies procurement workflow, translating to $14K dynamic savings annually.\nOrchestrate comprehensive travel logistics, event bookings, and calendar synchronizations for 4 key senior directors.\nTrain and support a team of 3 entry-level receptionists, standardizing greetings and office ticket resolution guidelines.',
        isCurrent: true
      }
    ],
    education: [
      {
        id: 'off-ed1',
        school: 'University of Washington',
        degree: 'Bachelor of Arts (B.A.)',
        fieldOfStudy: 'Communications & Business Administration',
        startDate: '2015-09-01',
        endDate: '2019-06-15',
        location: 'Seattle, WA'
      }
    ],
    skills: ['Calendar Management', 'Vendor Negotiation', 'Procurement & Budgeting', 'Salesforce CRM', 'Microsoft Office Suite', 'Expensify'],
    certifications: [
      {
        id: 'off-c1',
        name: 'Certified Administrative Professional (CAP)',
        issuer: 'IAAP Organization',
        date: '2023-08-15'
      }
    ],
    volunteer: [],
    languages: [
      {
        id: 'off-l1',
        name: 'English',
        proficiency: 'Native'
      }
    ],
    achievements: [
      'Pioneered Summit\'s Green Initiative, reducing paper consumption by 45%'
    ],
    references: []
  },
  'career-changer': {
    personalInfo: {
      name: 'Marcus Vance',
      email: 'marcus.vance@techcareer.com',
      phone: '(555) 999-0000',
      location: 'Denver, CO',
      website: 'marcusvancedesign.com',
      linkedin: 'linkedin.com/in/marcusvance',
      professionalSummary: 'Versatile Product Designer transitioning from a 7-year background in High-End Culinary Management. Combining culinary layout precision, fast critical thinking, and high-stakes communication with modern UI design methodologies.'
    },
    experience: [
      {
        id: 'car-e1',
        company: 'The Glass Bistro Group',
        role: 'Head Culinary Director / General Manager',
        startDate: '2019-03-01',
        endDate: '2025-12-31',
        description: 'Orchestrated high-pressure line services under strict guidelines, raising kitchen order throughput metrics by 25%.\nManaged a menu-resource budget of $450K annually, utilizing deep spreadsheets and forecasting to save 8% in inventory waste.\nAnalyzed diner feedback surveys and structured menu layout alterations, directly increasing review averages on Yelp from 3.8 to 4.6.',
        isCurrent: false
      }
    ],
    education: [
      {
        id: 'car-ed1',
        school: 'CareerFoundry Bootcamp',
        degree: 'Professional Certificate',
        fieldOfStudy: 'UI/UX & Interactive Product Design',
        startDate: '2026-01-05',
        endDate: '2026-05-15',
        location: 'Online'
      }
    ],
    skills: ['Figma Wireframing', 'User Research', 'A/B Testing', 'Stakeholder Relations', 'Budget Allocation', 'Troubleshooting Bottlenecks'],
    certifications: [
      {
        id: 'car-c1',
        name: 'Google UX Design Professional Certificate',
        issuer: 'Coursera / Google L&D',
        date: '2026-03-10'
      }
    ],
    volunteer: [],
    languages: [
      {
        id: 'car-l1',
        name: 'English',
        proficiency: 'Native'
      }
    ],
    achievements: [
      'Successfully led the culinary design for 2 Michelin-starred establishments'
    ],
    references: []
  },
  'esl': {
    personalInfo: {
      name: 'Amara Lopez',
      email: 'amara.lopez@international.com',
      phone: '(555) 333-8811',
      location: 'New York, NY',
      website: '',
      linkedin: 'linkedin.com/in/amaralopez-esl',
      professionalSummary: 'Detail-oriented International Trade Coordinator with bilingual competency in Native Spanish and Professional English. Broad experience directing import documentation filings and coordinating global shipping schedules.'
    },
    experience: [
      {
        id: 'esl-e1',
        company: 'Apex Global Logistics Corp',
        role: 'International Import Coordinator',
        startDate: '2024-02-15',
        endDate: 'Present',
        description: 'Direct compliance filings with customs officials, ensuring 100% on-time clearance across international borders.\nTranslate and edit core shipping catalogs and invoices, clarifying confusing translation bottlenecks for global suppliers.\nResolve supplier questions regarding freight schedules, avoiding extra port storage fees.',
        isCurrent: true
      }
    ],
    education: [
      {
        id: 'esl-ed1',
        school: 'Universidad Autonoma de Madrid',
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'International Business & Trade Logstics',
        startDate: '2019-09-01',
        endDate: '2023-06-15',
        location: 'Madrid, Spain'
      }
    ],
    skills: ['Bilingual Translation (Eng/Spa)', 'Customs Declarations', 'Global Client Management', 'Supply Chain Coordination', 'Grammatical Clarity', 'Logistics Software'],
    certifications: [],
    volunteer: [],
    languages: [
      {
        id: 'esl-l1',
        name: 'Spanish',
        proficiency: 'Native'
      },
      {
        id: 'esl-l2',
        name: 'English',
        proficiency: 'Fluent'
      }
    ],
    achievements: [
      'Spearheaded the integration of 4 major Latin American freight carriers, cutting fees by 14%'
    ],
    references: []
  }
};

export const MOCK_JOB_DESCRIPTIONS = [
  {
    title: 'Customer Success Specialist',
    company: 'SaaSify Inc.',
    description: `We are seeking an empathetic, self-motivated Customer Success Specialist to support our growing user base.
Key Responsibilities:
- Manage customer ticketing system and respond to customer queries timely.
- Conduct onboarding and training webinars for new clients.
- Collaborate with Sales and Product teams to reduce churn.
- Maintain high response accuracy and satisfaction ratings.
Requirements:
- Strong communication, empathy, and conflict resolution skills.
- Familiarity with helpdesk tools (Zendesk, Salesforce CRM) is a plus.
- Able to handle multiple customer priorities simultaneously.
- Fluency in Spanish or multiple languages is highly desired.`
  },
  {
    title: 'Junior Web Developer',
    company: 'PixelForge Studios',
    description: `PixelForge Studios is looking for a Junior React Web Developer to turn visual designs into responsive websites.
Key Duties:
- Write clean, maintainable TypeScript and React components.
- Style interfaces using Tailwind CSS to align with brand wireframes.
- Debug web elements, APIs, and ensure robust client state preservation.
- Participate in Agile standups and work with senior engineers under Docker environments.
Key Keywords Required:
- TypeScript, React, TailwindCSS, State Management, Git, Docker, RESTful APIs, Agile, CSS design.`
  },
  {
    title: 'Operations Coordinator',
    company: 'Logistics Group USA',
    description: `We need an Operations Coordinator to synchronize calendars, manage workspace inventories, and negotiate corporate vendor contracts.
Key Duties:
- Schedule and coordinate executive meetings and multi-timezone schedules.
- Review expense sheets and inventory records using high-level spreadsheet reporting.
- Source and negotiate office vendor and procurement options to save costs.
- Manage office staff, standardizing guidelines and training receptionist personnel.`
  }
];

export const MOCK_DRAFTS: SavedDraft[] = [
  {
    id: 'draft-1',
    title: 'Main Professional Profile',
    category: 'office',
    lastEdited: '2026-05-23T18:45:00Z',
    progress: 85,
    resume: CATEGORY_TEMPLATES['office']
  },
  {
    id: 'draft-2',
    title: 'Software Dev - Entry Level',
    category: 'college',
    lastEdited: '2026-05-22T10:15:00Z',
    progress: 95,
    resume: CATEGORY_TEMPLATES['college']
  }
];

export const SUGGESTED_REWRITES: { original: string; improved: string; category: string; description: string }[] = [
  {
    original: 'Helped customers buy products and did checkout.',
    improved: 'Facilitated up to 60+ customer checkout flows hourly, utilizing customer care metrics and active cross-selling to raise average item totals by 12%.',
    category: 'service',
    description: 'Adds quantity, methodology, and outcome metrics.'
  },
  {
    original: 'I was cleaning the workspace up.',
    improved: 'Maintained strict compliance standards by implementing an advanced sanitation protocol, cutting auditing times by 30%.',
    category: 'service',
    description: 'Elevates simple cleaning tasks into audit-quality compliance metrics.'
  },
  {
    original: 'Worked on school projects in a group.',
    improved: 'Coordinated task breakdowns in a 4-person Agile team, delivering high-fidelity prototypes on budget and on schedule.',
    category: 'college',
    description: 'Highlights modern project management frameworks.'
  },
  {
    original: 'Wrote some code for our company web page.',
    improved: 'Architected and shipped dynamic backend REST APIs, reducing database response times by 15%.',
    category: 'college',
    description: 'Specifies technologies and concrete performance outcomes.'
  },
  {
    original: 'Managed calendars for the executive.',
    improved: 'Synchronized dynamic executive calendars across 3 international time zones, ensuring zero scheduling overlap for critical stakeholder meetings.',
    category: 'office',
    description: 'Demonstrates complexity, scale, and exact responsibilities.'
  },
  {
    original: 'I wrote mails and translated documents for suppliers.',
    improved: 'Facilitated cross-border supplier relations by translating and auditing multi-language specifications and supply contracts.',
    category: 'esl',
    description: 'Enhances business grammar clarity and emphasizes multi-national skills.'
  }
];

export const SPELLCHECK_HINTS = [
  { wrong: 'responsable', right: 'responsible', message: 'Common spelling error in professional resumes' },
  { wrong: 'achievement', right: 'achievement', message: 'Watch the "i" before "e" sequence' },
  { wrong: 'cordineted', right: 'coordinated', message: 'Verify letters in "coordinated"' },
  { wrong: 'manger', right: 'manager', message: 'Typo: "manger" (feeding trough) instead of "manager" (leader)' },
  { wrong: 'internshipp', right: 'internship', message: 'Double "p" typo' }
];
