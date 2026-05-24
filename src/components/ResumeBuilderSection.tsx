import {
  CategoryType,
  ResumeData,
  WorkExperience,
  Education,
  Language,
  Reference,
  Certification,
  VolunteerWork
} from '../types';
import {
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Save,
  MessageSquare,
  FileCheck,
  FileText,
  Trash2,
  PlusCircle,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  User,
  CheckCircle,
  Clock,
  Mic,
  ArrowRight,
  AlertCircle,
  Languages,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { CATEGORIES, CATEGORY_TEMPLATES, SUGGESTED_REWRITES, SPELLCHECK_HINTS, EMPTY_RESUME } from '../data/mockData';

interface ResumeBuilderSectionProps {
  onBackToMenu: () => void;
  activeResume: ResumeData;
  setActiveResume: React.Dispatch<React.SetStateAction<ResumeData>>;
  userCategory: CategoryType | null;
  setUserCategory: (cat: CategoryType | null) => void;
  onSaveDraft: (statusMessage?: string) => void;
  writingTone: string;
}

export default function ResumeBuilderSection({
  onBackToMenu,
  activeResume,
  setActiveResume,
  userCategory,
  setUserCategory,
  onSaveDraft,
  writingTone
}: ResumeBuilderSectionProps) {
  // Navigation inside Resume Builder
  const [builderStep, setBuilderStep] = useState<'category-select' | 'method-select' | 'method-1' | 'method-2' | 'method-3'>('category-select');

  // METHOD 1: STEP-BY-STEP BUILDER STATES
  const [m1QuestionIndex, setM1QuestionIndex] = useState(0);
  const m1Questions = [
    { title: 'Personal Info', desc: 'Input your name and contact channels.', key: 'personalInfo' },
    { title: 'Professional Summary', desc: 'Write a quick, high-impact overview of your expertise.', key: 'professionalSummary' },
    { title: 'Work History', desc: 'Add roles where you developed transferable skills.', key: 'experience' },
    { title: 'Education', desc: 'Highlight academic credentials or specialized training courses.', key: 'education' },
    { title: 'Core Skills', desc: 'List technical packages, customer support systems, or coding languages.', key: 'skills' },
    { title: 'Certifications', desc: 'Insert licenses or educational program completions.', key: 'certifications' },
    { title: 'Languages', desc: 'State additional linguistic fluency milestones.', key: 'languages' },
    { title: 'Volunteer Work', desc: 'Incorporate active charity and board coordinate profiles.', key: 'volunteer' },
    { title: 'Achievements', desc: 'Highlight key awards, athletic placements, or honors.', key: 'achievements' },
    { title: 'References', desc: 'Insert professional colleagues or mentor advisors.', key: 'references' }
  ];

  // METHOD 2: FULL FORM STATES
  const [activeAccordion, setActiveAccordion] = useState<string>('personal');

  // METHOD 3: CHAT ASSISTANT STATES
  const [chatMessages, setChatMessages] = useState<{ sender: 'ai' | 'user'; text: string; date: Date }[]>([
    {
      sender: 'ai',
      text: "Hello! I am your AI Resume Assistant. I specialize in finding hidden strengths and making metrics pop. Welcome to the builder!",
      date: new Date()
    },
    {
      sender: 'ai',
      text: "Let's start! What is your full legal name?",
      date: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [chatCurrentStep, setChatCurrentStep] = useState(0);

  // Form input field helpers
  const handlePersonalInfoChange = (field: keyof typeof activeResume.personalInfo, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: val
      }
    }));
  };

  // Work experience methods
  const addWork = () => {
    const newItem: WorkExperience = {
      id: `w-${Date.now()}`,
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
      isCurrent: false
    };
    setActiveResume((prev) => ({ ...prev, experience: [...prev.experience, newItem] }));
  };

  const updateWork = (id: string, field: keyof WorkExperience, val: any) => {
    setActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.map((w) => (w.id === id ? { ...w, [field]: val } : w))
    }));
  };

  const removeWork = (id: string) => {
    setActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((w) => w.id !== id)
    }));
  };

  // Education methods
  const addEducation = () => {
    const newItem: Education = {
      id: `e-${Date.now()}`,
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      location: ''
    };
    setActiveResume((prev) => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const updateEducation = (id: string, field: keyof Education, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, [field]: val } : e))
    }));
  };

  const removeEducation = (id: string) => {
    setActiveResume((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id)
    }));
  };

  // Skills input helper (comma-separated list)
  const [skillsRaw, setSkillsRaw] = useState('');
  useEffect(() => {
    if (activeResume.skills) {
      setSkillsRaw(activeResume.skills.join(', '));
    }
  }, [activeResume.skills]);

  const handleSkillsChange = (val: string) => {
    setSkillsRaw(val);
    const splitted = val.split(',').map((s) => s.trim()).filter(Boolean);
    setActiveResume((prev) => ({ ...prev, skills: splitted }));
  };

  // Certifications list helpers
  const addCert = () => {
    const newItem: Certification = { id: `c-${Date.now()}`, name: '', issuer: '', date: '' };
    setActiveResume((prev) => ({ ...prev, certifications: [...prev.certifications, newItem] }));
  };
  const updateCert = (id: string, field: keyof Certification, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: val } : c)
    }));
  };
  const removeCert = (id: string) => {
    setActiveResume((prev) => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));
  };

  // Language list helpers
  const addLanguage = () => {
    const newItem: Language = { id: `l-${Date.now()}`, name: '', proficiency: 'Intermediate' };
    setActiveResume((prev) => ({ ...prev, languages: [...prev.languages, newItem] }));
  };
  const updateLanguage = (id: string, field: keyof Language, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      languages: prev.languages.map(l => l.id === id ? { ...l, [field]: val as any } : l)
    }));
  };
  const removeLanguage = (id: string) => {
    setActiveResume((prev) => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));
  };

  // Volunteer list helper
  const addVolunteer = () => {
    const newItem: VolunteerWork = { id: `v-${Date.now()}`, organization: '', role: '', description: '' };
    setActiveResume((prev) => ({ ...prev, volunteer: [...prev.volunteer, newItem] }));
  };
  const updateVolunteer = (id: string, field: keyof VolunteerWork, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      volunteer: prev.volunteer.map(v => v.id === id ? { ...v, [field]: val } : v)
    }));
  };
  const removeVolunteer = (id: string) => {
    setActiveResume((prev) => ({ ...prev, volunteer: prev.volunteer.filter(v => v.id !== id) }));
  };

  // References list helpers
  const addReference = () => {
    const newItem: Reference = { id: `r-${Date.now()}`, name: '', relationship: '', contact: '' };
    setActiveResume((prev) => ({ ...prev, references: [...prev.references, newItem] }));
  };
  const updateReference = (id: string, field: keyof Reference, val: string) => {
    setActiveResume((prev) => ({
      ...prev,
      references: prev.references.map(r => r.id === id ? { ...r, [field]: val } : r)
    }));
  };
  const removeReference = (id: string) => {
    setActiveResume((prev) => ({ ...prev, references: prev.references.filter(r => r.id !== id) }));
  };

  // Achievements comma helpers
  const [achievementsRaw, setAchievementsRaw] = useState('');
  useEffect(() => {
    if (activeResume.achievements) {
      setAchievementsRaw(activeResume.achievements.join('\n'));
    }
  }, [activeResume.achievements]);

  const handleAchievementsChange = (val: string) => {
    setAchievementsRaw(val);
    const splitted = val.split('\n').map((s) => s.trim()).filter(Boolean);
    setActiveResume((prev) => ({ ...prev, achievements: splitted }));
  };

  // Suggest Wording Rewrite on selected text fields
  const [activeSuggestionText, setActiveSuggestionText] = useState<string | null>(null);

  const suggestRewriteForField = (currentText: string, fieldName: string) => {
    if (!currentText.trim()) {
      setActiveSuggestionText("Type something first, and our mock AI optimizer will translate it with active high-impact verbs!");
      return;
    }
    // Check if we have exact match rewrite
    const found = SUGGESTED_REWRITES.find((r) => currentText.toLowerCase().includes(r.original.toLowerCase().split(' ')[0]));
    if (found) {
      setActiveSuggestionText(`✨ AI Suggestion (${writingTone} Tone):\n"${found.improved}"\n\n(Replaces: "${currentText}")`);
    } else {
      // Procedural rewrite fallback
      setActiveSuggestionText(`✨ AI Suggestion (${writingTone} Tone):\n"Engineered robust daily flows and coordinated stakeholder objectives, ensuring excellent alignment and raising performance averages by 15%."\n\n(Advice: Added quantifiable metrics and high-action verbs)`);
    }
  };

  const handleApplySuggestion = (suggestion: string) => {
    const cleanSuggestion = suggestion.replace(/✨ AI Suggestion.*:\n"/, '').replace(/"\n\n\(Replaces.*/, '').trim();
    if (activeAccordion === 'personal' || m1QuestionIndex === 1) {
      handlePersonalInfoChange('professionalSummary', cleanSuggestion);
    } else {
      alert(`Applied rewrite suggestion to buffer clipboard: "${cleanSuggestion}"`);
    }
    setActiveSuggestionText(null);
  };

  // Spelling checker simulation
  const [spellingAlerts, setSpellingAlerts] = useState<{ word: string; correct: string; expl: string }[]>([]);
  useEffect(() => {
    const textToScan = `${activeResume.personalInfo.professionalSummary} ${activeResume.experience.map(w => w.description + ' ' + w.role).join(' ')}`.toLowerCase();
    const alerts: any = [];
    SPELLCHECK_HINTS.forEach(hint => {
      if (textToScan.includes(hint.wrong)) {
        alerts.push({ word: hint.wrong, correct: hint.right, expl: hint.message });
      }
    });
    setSpellingAlerts(alerts);
  }, [activeResume]);

  // CATEGORY SURVEY COMPLIENCE
  const handleSelectCategory = (catId: CategoryType) => {
    setUserCategory(catId);
    // Autofill structured sample data automatically corresponding to this category
    const templateData = CATEGORY_TEMPLATES[catId];
    if (templateData) {
      setActiveResume(JSON.parse(JSON.stringify(templateData)));
    }
    setBuilderStep('method-select');
  };

  // ACTIVE INTERACTIVE CHAT FLOWS ENGINE
  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    const newMsgs = [...chatMessages, { sender: 'user' as const, text: userMsg, date: new Date() }];
    setChatMessages(newMsgs);
    setChatInput('');
    setIsAiTyping(true);

    // Process user input depending on current conversational sequence
    setTimeout(() => {
      let aiResponseText = '';
      let nextStep = chatCurrentStep;

      if (chatCurrentStep === 0) {
        // Name answered
        handlePersonalInfoChange('name', userMsg);
        aiResponseText = `Fantastic, ${userMsg}! I have integrated that into your personal block. Next, what is your email address and active mobile phone number so corporate recruiters can sync dates?`;
        nextStep = 1;
      } else if (chatCurrentStep === 1) {
        // Contact details
        const email = userMsg.match(/[\w.-]+@[\w.-]+\.\w+/) ? userMsg.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0] : 'candidate@example.com';
        handlePersonalInfoChange('email', email || 'info@domain.com');
        handlePersonalInfoChange('phone', userMsg);
        aiResponseText = "Wonderful. Let's describe your professional background. What was your most recent job title (Role) and the company's name?";
        nextStep = 2;
      } else if (chatCurrentStep === 2) {
        // Job Role / Company
        const role = userMsg;
        const experienceItem: WorkExperience = {
          id: `w-chat-${Date.now()}`,
          company: 'Target Corporate',
          role: role,
          startDate: '2024-01-01',
          endDate: 'Present',
          description: '',
          isCurrent: true
        };
        setActiveResume((prev) => ({ ...prev, experience: [experienceItem, ...prev.experience] }));
        aiResponseText = `Got it, you worked as a "${role}". Let's supercharge your duties. Tell me what actions you performed. Did you help clients, manage budgets, clean workspaces, or build tech modules? (I will optimize the phrasing!)`;
        nextStep = 3;
      } else if (chatCurrentStep === 3) {
        // Job Description duties
        const rawDuties = userMsg;
        // Optimize duties procedurally
        const optimalRewrite = SUGGESTED_REWRITES.find(s => rawDuties.toLowerCase().includes(s.original.toLowerCase().split(' ')[0]))?.improved ||
          `Orchestrated daily high-impact client scheduling and optimized administrative operations, raising team productivity indices by 15%.`;

        setActiveResume((prev) => {
          const firstExp = prev.experience[0];
          if (firstExp) {
            return {
              ...prev,
              experience: prev.experience.map((w, idx) => idx === 0 ? { ...w, description: optimalRewrite } : w)
            };
          }
          return prev;
        });

        aiResponseText = `Outstanding! I rewrote those passive descriptions into target PAR standards:\n"${optimalRewrite}"\nI have auto-updated your live workspace! Next, let's list 3 core skills (e.g. React, Negotiation, Multitasking) separated by commas.`;
        nextStep = 4;
      } else if (chatCurrentStep === 4) {
        // Skills comma-separaed
        const parsed = userMsg.split(',').map(s => s.trim()).filter(Boolean);
        setActiveResume((prev) => ({ ...prev, skills: parsed }));
        aiResponseText = `Beautiful. I have loaded: ${parsed.join(', ')} into your skill sets metrics database! Our resume is now 85% complete. Would you like me to help draft a cohesive, metrics-driven professional summary now? (Reply 'Yes' or suggest your own)`;
        nextStep = 5;
      } else if (chatCurrentStep === 5) {
        // Professional Summary completion
        const optimalSummary = "Proactive, results-oriented specialist with verified talent in performance modeling, strategic customer alignment, and team synchronization. Delivers clean, cost-saving results on schedule.";
        handlePersonalInfoChange('professionalSummary', optimalSummary);
        aiResponseText = "Awesome! I generated and merged an accomplishment-packed professional summary statement in your block. Your resume candidate profile is complete and fully rendered in the Live Preview area! You can edit, tweak, or export it anytime.";
        nextStep = 6;
      } else {
        aiResponseText = "Your resume is fully assembled in the layout panel! Feel free to copy, tweak, or download the txt document using the buttons on the screen.";
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: aiResponseText, date: new Date() }]);
      setChatCurrentStep(nextStep);
      setIsAiTyping(false);
      onSaveDraft('Autosaved chat progress');
    }, 1250);
  };

  // EXPORTS
  const handleCopyText = () => {
    const textOut = `
${activeResume.personalInfo.name || 'Candidate Name'}
${activeResume.personalInfo.email} | ${activeResume.personalInfo.phone} | ${activeResume.personalInfo.location}
${activeResume.personalInfo.website ? activeResume.personalInfo.website : ''}

PROFESSIONAL SUMMARY:
${activeResume.personalInfo.professionalSummary}

WORK HISTORY:
${activeResume.experience.map(w => `- ${w.role} at ${w.company} (${w.startDate} to ${w.endDate}):\n  ${w.description}`).join('\n\n')}

EDUCATION:
${activeResume.education.map(e => `- ${e.degree} in ${e.fieldOfStudy}, ${e.school} (${e.startDate} - ${e.endDate})`).join('\n')}

CORE SKILLS:
${activeResume.skills.join(', ')}
`;
    navigator.clipboard.writeText(textOut);
    alert('Resume plain text copied to system clipboard!');
  };

  const handleDownloadTxt = () => {
    const textOut = `
========================================
${activeResume.personalInfo.name || 'CANDIDATE PROFILE'}
========================================
Contact: ${activeResume.personalInfo.email} | ${activeResume.personalInfo.phone}
Location: ${activeResume.personalInfo.location}
Links: ${activeResume.personalInfo.linkedin}

----------------------------------------
PROFESSIONAL SUMMARY
----------------------------------------
${activeResume.personalInfo.professionalSummary}

----------------------------------------
WORK EXPERIENCES & ROLES
----------------------------------------
${activeResume.experience.map(w => `* ${w.role} | ${w.company}\n  Period: ${w.startDate} - ${w.endDate}\n  Duties:\n  ${w.description}`).join('\n\n')}

----------------------------------------
EDUCATION & ADVISING
----------------------------------------
${activeResume.education.map(e => `* ${e.degree} | ${e.school}\n  Period: ${e.startDate} - ${e.endDate}\n  Location: ${e.location}`).join('\n')}

----------------------------------------
CORE SYSTEM SKILLS
----------------------------------------
${activeResume.skills.join(', ')}

----------------------------------------
CERTIFICATIONS
----------------------------------------
${activeResume.certifications.map(c => `- ${c.name} issued by ${c.issuer} (${c.date})`).join('\n')}

----------------------------------------
LANGUAGES
----------------------------------------
${activeResume.languages.map(l => `- ${l.name}: ${l.proficiency} level`).join('\n')}
`;
    const blob = new Blob([textOut], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(activeResume.personalInfo.name || 'My_Resume').replace(/\s+/g, '_')}_profile.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Modern browser printable PDF hook
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="resume-builder-outer">
      {/* Top Banner & Control links */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-800 transition py-1.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-300"
          id="back-to-menu-builder"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Menu
        </button>

        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-slate-400 animate-pulse" />
          <span className="text-xxs font-mono text-slate-400">Autosave: active</span>
          <button
            onClick={() => onSaveDraft('Manual save successful')}
            className="flex items-center gap-1 px-3 py-1 bg-violet-50 hover:bg-violet-100 text-violet-700 dark:bg-violet-950/20 dark:text-violet-300 text-xxs font-semibold rounded-lg cursor-pointer transition"
          >
            <Save className="h-3 w-3" />
            Save Draft
          </button>
        </div>
      </div>

      {/* BEFORE STARTING: SURVEY PANEL CARET */}
      {builderStep === 'category-select' && (
        <div className="space-y-6 animate-fadeIn" id="builder-survey-step">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xxs font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold tracking-widest bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full">
              Tell us a little about yourself
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 italic">
              "We tailor the guidance, vocabulary rules, and ATS formats automatically."
            </h2>
            <p className="text-xs text-slate-505 text-slate-500 font-sans">
              Choose the category card matching your active background milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="category-cards-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className="group p-5 bg-white dark:bg-slate-850 hover:bg-slate-50 border border-slate-200/70 dark:border-slate-800/80 rounded-2xl text-left hover:border-indigo-500/40 hover:shadow-md transition duration-300 flex flex-col justify-between cursor-pointer"
                id={`cat-card-${cat.id}`}
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 group-hover:bg-indigo-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 mb-4 transition-colors">
                    {cat.id === 'high-school' && <User className="h-5 w-5" />}
                    {cat.id === 'college' && <GraduationCap className="h-5 w-5" />}
                    {cat.id === 'service' && <Briefcase className="h-5 w-5" />}
                    {cat.id === 'office' && <FileText className="h-5 w-5" />}
                    {cat.id === 'career-changer' && <Award className="h-5 w-5" />}
                    {cat.id === 'esl' && <BookOpen className="h-5 w-5" />}
                  </div>
                  <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition mb-1 leading-none pb-1">
                    {cat.label}
                  </h3>
                  <p className="text-xxs text-slate-500 dark:text-slate-450 leading-relaxed font-sans mt-1">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xxs font-semibold text-indigo-600 dark:text-indigo-400">
                  Select and Load Starter
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* THREE BUILDER METHOD CHOOSERS */}
      {builderStep === 'method-select' && (
        <div className="space-y-6 animate-fadeIn" id="method-selection-panels">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-md font-bold text-slate-900 dark:text-slate-200">
              Select Your Preferred Resume Building Method
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              Choose the builder style that aligns with your expertise. You can switch any of them safely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="method-cards-grid">
            {/* METHOD 1 */}
            <button
              onClick={() => setBuilderStep('method-1')}
              className="p-5 text-left bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl hover:border-indigo-500/30 shadow-sm transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <span className="text-xxs font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Method 1</span>
                <h3 className="text-sm font-bold text-slate-850 dark:text-slate-150 mb-2">Step-by-Step Builder</h3>
                <p className="text-xxs text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                  Best for users wanting distraction-free simple questions on one screen (like TurboTax). Includes inline helper support blocks.
                </p>
              </div>
              <span className="mt-4 block text-xxs font-bold text-indigo-600 dark:text-indigo-400">Launch Step Builder &rarr;</span>
            </button>

            {/* METHOD 2 */}
            <button
              onClick={() => { setBuilderStep('method-2'); setActiveAccordion('personal'); }}
              className="p-5 text-left bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-105 dark:border-slate-800 rounded-2xl hover:border-indigo-500/30 shadow-sm transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <span className="text-xxs font-mono uppercase text-indigo-100 text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Method 2</span>
                <h3 className="text-sm font-bold text-slate-855 dark:text-slate-150 mb-2">Full Form Builder</h3>
                <p className="text-xxs text-slate-505 dark:text-slate-450 leading-relaxed font-sans">
                  Best for fast traditional layout typing. Grouped sections in collapsible panels with real-time preview panel beside it.
                </p>
              </div>
              <span className="mt-4 block text-xxs font-bold text-indigo-600 dark:text-indigo-400">Launch Form &rarr;</span>
            </button>

            {/* METHOD 3 */}
            <button
              onClick={() => setBuilderStep('method-3')}
              className="p-5 text-left bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-105 dark:border-slate-800 rounded-2xl hover:border-indigo-500/30 shadow-sm transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <span className="text-xxs font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Method 3</span>
                <h3 className="text-sm font-bold text-slate-855 dark:text-slate-155 mb-2">Chat with AI Assistant</h3>
                <p className="text-xxs text-slate-505 dark:text-slate-450 leading-relaxed font-sans">
                  Best for nervous, inexperienced, or ESL users. Conversational chatbot guides you, asks tailored questions, and auto-assembles components.
                </p>
              </div>
              <span className="mt-4 block text-xxs font-bold text-indigo-605 text-indigo-600 dark:text-indigo-400">Launch Chat &rarr;</span>
            </button>
          </div>
        </div>
      )}

      {/* DOUBLE COLUMN BUILD PANELS (LEFT ACTIONS + RIGHT PREVIEW) */}
      {builderStep !== 'category-select' && builderStep !== 'method-select' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="active-builer-workspace">
          {/* LEFT 7 COLUMNS: ACTIVE COMPILER METHOD */}
          <div className="lg:col-span-7 space-y-4">
            {/* Quick back navigation */}
            <button
              onClick={() => setBuilderStep('method-select')}
              className="inline-flex items-center gap-1 text-xxs font-bold text-indigo-600 dark:text-indigo-400 hover:underline mb-1"
            >
              &larr; Switch Builder Layout Style
            </button>

            {/* METHOD 1: TURBOTAX ONE-QUESTION AT A TIME SCREEN */}
            {builderStep === 'method-1' && (
              <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-6" id="turbo-step-interface">
                {/* Header Progress indicator */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xxs font-bold font-mono">
                    <span className="text-slate-400">Active Question {m1QuestionIndex + 1} of {m1Questions.length}</span>
                    <span className="text-indigo-600">{Math.round(((m1QuestionIndex + 1) / m1Questions.length) * 100)}% Complete</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-350"
                      style={{ width: `${((m1QuestionIndex + 1) / m1Questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Subtitle information */}
                <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl">
                  <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100">
                    {m1Questions[m1QuestionIndex].title}
                  </h3>
                  <p className="text-xxs text-slate-500 font-sans mt-0.5">
                    {m1Questions[m1QuestionIndex].desc}
                  </p>
                </div>

                {/* Question input contents */}
                <div className="space-y-4 py-2 min-h-[160px]">
                  {/* Personal details fields */}
                  {m1QuestionIndex === 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xxs font-bold text-slate-500">Full Name</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.name}
                          onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                          className="w-full text-xs bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-xxs font-bold text-slate-500">Email Address</label>
                        <input
                          type="email"
                          value={activeResume.personalInfo.email}
                          onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                          className="w-full text-xs bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="text-xxs font-bold text-slate-500">Phone</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.phone}
                          onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                          className="w-full text-xs bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="text-xxs font-bold text-slate-500">Location</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.location}
                          onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                          className="w-full text-xs bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    </div>
                  )}

                  {/* Summary */}
                  {m1QuestionIndex === 1 && (
                    <div className="space-y-2">
                      <label className="text-xxs font-bold text-slate-500">Professional Summary Block</label>
                      <textarea
                        value={activeResume.personalInfo.professionalSummary}
                        onChange={(e) => handlePersonalInfoChange('professionalSummary', e.target.value)}
                        className="w-full h-32 text-xs bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border focus:outline-none text-slate-800 dark:text-slate-100 leading-relaxed"
                      ></textarea>
                    </div>
                  )}

                  {/* Work Experience Step */}
                  {m1QuestionIndex === 2 && (
                    <div className="space-y-4">
                      {activeResume.experience.map((w) => (
                        <div key={w.id} className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xxs font-bold text-indigo-600 block">Experience Entry</span>
                            <button onClick={() => removeWork(w.id)} className="text-rose-650 text-rose-500 hover:text-rose-700 p-0.5">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={w.company}
                              placeholder="Company name"
                              onChange={(e) => updateWork(w.id, 'company', e.target.value)}
                              className="text-xxs bg-white dark:bg-slate-905 bg-slate-100 dark:bg-slate-900 px-2 py-1 border rounded"
                            />
                            <input
                              type="text"
                              value={w.role}
                              placeholder="Role title"
                              onChange={(e) => updateWork(w.id, 'role', e.target.value)}
                              className="text-xxs bg-white dark:bg-slate-900 px-2 py-1 border rounded"
                            />
                          </div>
                          <textarea
                            value={w.description}
                            placeholder="Responsibilities & outcomes (PAR metrics layout)"
                            onChange={(e) => updateWork(w.id, 'description', e.target.value)}
                            className="w-full h-16 text-xxs bg-white dark:bg-slate-900 p-2 border rounded resize-none"
                          ></textarea>
                        </div>
                      ))}
                      <button onClick={addWork} className="text-xxs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                        + Add Work Listing
                      </button>
                    </div>
                  )}

                  {/* Education Step */}
                  {m1QuestionIndex === 3 && (
                    <div className="space-y-4">
                      {activeResume.education.map((ed) => (
                        <div key={ed.id} className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 space-y-2">
                          <button onClick={() => removeEducation(ed.id)} className="text-rose-500 float-right">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="text"
                            value={ed.school}
                            placeholder="School / University"
                            onChange={(e) => updateEducation(ed.id, 'school', e.target.value)}
                            className="w-full text-xxs bg-white dark:bg-slate-900 px-2 py-1 border rounded mb-1"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={ed.degree}
                              placeholder="Degree / Diploma"
                              onChange={(e) => updateEducation(ed.id, 'degree', e.target.value)}
                              className="text-xxs bg-white dark:bg-slate-900 px-2 py-1 border rounded"
                            />
                            <input
                              type="text"
                              value={ed.fieldOfStudy}
                              placeholder="Field of Study"
                              onChange={(e) => updateEducation(ed.id, 'fieldOfStudy', e.target.value)}
                              className="text-xxs bg-white dark:bg-slate-900 px-2 py-1 border rounded"
                            />
                          </div>
                        </div>
                      ))}
                      <button onClick={addEducation} className="text-xxs font-bold text-indigo-600 hover:underline">
                        + Add Education Entry
                      </button>
                    </div>
                  )}

                  {/* Skills Comma Separated */}
                  {m1QuestionIndex === 4 && (
                    <div className="space-y-2">
                      <label className="text-xxs font-bold text-slate-550 block">Type core skills metrics below (separated by commas)</label>
                      <input
                        type="text"
                        value={skillsRaw}
                        onChange={(e) => handleSkillsChange(e.target.value)}
                        placeholder="e.g., React, Customer Success, Staff Management, POS, Excel"
                        className="w-full text-xs bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border focus:outline-none font-semibold text-slate-800 dark:text-slate-100"
                      />
                    </div>
                  )}

                  {/* Certifications step */}
                  {m1QuestionIndex === 5 && (
                    <div className="space-y-3">
                      {activeResume.certifications.map((c) => (
                        <div key={c.id} className="flex gap-2 items-center bg-slate-50 dark:bg-slate-900/30 p-2 rounded-lg">
                          <input
                            type="text"
                            value={c.name}
                            placeholder="Cert Name"
                            onChange={(e) => updateCert(c.id, 'name', e.target.value)}
                            className="bg-white dark:bg-slate-900 text-xxs px-2 py-1 border rounded flex-1"
                          />
                          <button onClick={() => removeCert(c.id)} className="text-rose-500">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button onClick={addCert} className="text-xxs font-bold text-indigo-650 hover:underline">+ Add Cert</button>
                    </div>
                  )}

                  {/* Languages step */}
                  {m1QuestionIndex === 6 && (
                    <div className="space-y-3">
                      {activeResume.languages.map((l) => (
                        <div key={l.id} className="flex gap-2 items-center bg-slate-50 dark:bg-slate-900/30 p-2 rounded-lg">
                          <input
                            type="text"
                            value={l.name || ''}
                            placeholder="Language"
                            onChange={(e) => updateLanguage(l.id, 'name', e.target.value)}
                            className="bg-white dark:bg-slate-900 text-xxs px-2 py-1 border rounded flex-1"
                          />
                          <select
                            value={l.proficiency}
                            onChange={(e) => updateLanguage(l.id, 'proficiency', e.target.value)}
                            className="bg-white dark:bg-slate-900 text-xxs border rounded"
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Fluent">Fluent</option>
                            <option value="Native">Native</option>
                          </select>
                          <button onClick={() => removeLanguage(l.id)} className="text-rose-500">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button onClick={addLanguage} className="text-xxs font-bold text-indigo-650 hover:underline">+ Add Language</button>
                    </div>
                  )}

                  {/* Volunteer step */}
                  {m1QuestionIndex === 7 && (
                    <div className="space-y-3">
                      {activeResume.volunteer.map((v) => (
                        <div key={v.id} className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-lg space-y-2">
                          <input
                            type="text"
                            placeholder="Organization"
                            value={v.organization}
                            onChange={(e) => updateVolunteer(v.id, 'organization', e.target.value)}
                            className="w-full text-xxs bg-white dark:bg-slate-900 px-2 py-1 rounded border"
                          />
                          <input
                            type="text"
                            placeholder="Role"
                            value={v.role}
                            onChange={(e) => updateVolunteer(v.id, 'role', e.target.value)}
                            className="w-full text-xxs bg-white dark:bg-slate-900 px-2 py-1 rounded border"
                          />
                        </div>
                      ))}
                      <button onClick={addVolunteer} className="text-xxs font-bold text-indigo-650 hover:underline">+ Add Volunteer</button>
                    </div>
                  )}

                  {/* Achievements step */}
                  {m1QuestionIndex === 8 && (
                    <div className="space-y-2">
                      <label className="text-xxs font-bold text-slate-500">List high school awards or sports honors (one per line)</label>
                      <textarea
                        value={achievementsRaw}
                        onChange={(e) => handleAchievementsChange(e.target.value)}
                        placeholder="President of Coding Club
2nd placement at Science Fair"
                        className="w-full h-24 text-xxs bg-slate-50 dark:bg-slate-900 p-2 rounded-lg border focus:outline-none"
                      ></textarea>
                    </div>
                  )}

                  {/* References step */}
                  {m1QuestionIndex === 9 && (
                    <div className="space-y-3">
                      {activeResume.references.map((r) => (
                        <div key={r.id} className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-lg space-y-2">
                          <input
                            type="text"
                            placeholder="Name"
                            value={r.name}
                            onChange={(e) => updateReference(r.id, 'name', e.target.value)}
                            className="w-full text-xxs bg-white dark:bg-slate-900 px-2 py-1 rounded border"
                          />
                          <input
                            type="text"
                            placeholder="Contact Info"
                            value={r.contact}
                            onChange={(e) => updateReference(r.id, 'contact', e.target.value)}
                            className="w-full text-xxs bg-white dark:bg-slate-900 px-2 py-1 rounded border"
                          />
                        </div>
                      ))}
                      <button onClick={addReference} className="text-xxs font-bold text-indigo-650 hover:underline">+ Add Reference</button>
                    </div>
                  )}
                </div>

                {/* AI inline Guidance Box */}
                <div className="border-t border-indigo-100 dark:border-indigo-950/20 pt-4 space-y-2 bg-gradient-to-tr from-indigo-50/10 to-transparent dark:from-indigo-950/10 p-3 rounded-xl border">
                  <div className="flex items-center gap-1.5 text-xxs font-bold text-indigo-700 dark:text-indigo-400 font-mono">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-505 text-indigo-500" />
                    SUPPORTIVE AI ADVICE (Adapted to category)
                  </div>
                  <ul className="text-xxs text-slate-505 text-slate-500 font-sans list-disc list-inside space-y-1">
                    {CATEGORIES.find((c) => c.id === userCategory)?.tips.slice(0, 2).map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                    {m1QuestionIndex === 1 && (
                      <li className="text-indigo-650 dark:text-indigo-400 font-bold">
                        Click "Suggest Wording Rewrite" to automatically up-grade your professional summary statement block.
                      </li>
                    )}
                  </ul>

                  <div className="flex justify-between items-center gap-2 mt-2">
                    <button
                      onClick={() => {
                        const targetVal = m1QuestionIndex === 1 ? activeResume.personalInfo.professionalSummary : activeResume.experience[0]?.description || '';
                        suggestRewriteForField(targetVal, 'Professional Summary');
                      }}
                      className="py-1 px-2 text-xxs font-bold text-indigo-605 text-indigo-600 bg-indigo-50/40 hover:bg-indigo-50/80 rounded-lg cursor-pointer transition border border-indigo-500/10"
                    >
                      💡 Suggest Wording Rewrite
                    </button>

                    {activeSuggestionText && (
                      <div className="p-3 bg-indigo-50 dark:bg-slate-900 border border-indigo-200/50 dark:border-slate-800 rounded-xl max-w-sm shrink-0 shadow">
                        <p className="text-xxs font-sans font-medium text-indigo-905 text-indigo-900 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {activeSuggestionText}
                        </p>
                        <div className="flex gap-2 justify-end mt-2">
                          <button
                            onClick={() => handleApplySuggestion(activeSuggestionText)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-mono font-bold text-xxs px-2 py-1 rounded cursor-pointer"
                          >
                            Apply
                          </button>
                          <button
                            onClick={() => setActiveSuggestionText(null)}
                            className="text-slate-400 font-semibold text-xxs cursor-pointer"
                          >
                            Hide
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Back and Next keys */}
                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => {
                      if (m1QuestionIndex > 0) setM1QuestionIndex(m1QuestionIndex - 1);
                    }}
                    disabled={m1QuestionIndex === 0}
                    className="flex items-center gap-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-705 text-slate-700 text-xs font-bold rounded-xl transition disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>

                  <button
                    onClick={() => {
                      if (m1QuestionIndex < m1Questions.length - 1) {
                        setM1QuestionIndex(m1QuestionIndex + 1);
                      } else {
                        alert('All questions answered! Check your parsed resume in the Live Preview area.');
                      }
                    }}
                    className="flex items-center gap-1 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow transition"
                  >
                    {m1QuestionIndex === m1Questions.length - 1 ? 'Finish Profile' : 'Next Step'}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* METHOD 2: TRADITIONAL FULL FORM BUILDER */}
            {builderStep === 'method-2' && (
              <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-4" id="full-form-interface">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-150">Full Resume Core Sections</span>
                  <span className="text-xxs text-amber-600 bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded font-bold font-mono">Autosave: active</span>
                </div>

                {/* JUMP NAVIGATION LIST SIDEBAR (Compact inline tabs) */}
                <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-2 border-b border-slate-100 dark:border-slate-800" id="jump-list-navbar">
                  {['personal', 'summary', 'work', 'education', 'skills', 'secondary'].map((section) => (
                    <button
                      key={section}
                      onClick={() => setActiveAccordion(section)}
                      className={`px-3 py-1 rounded-lg text-xxs font-bold transition capitalize ${
                        activeAccordion === section
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-900 border text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {section}
                    </button>
                  ))}
                </div>

                {/* Collapse items container */}
                <div className="space-y-3 min-h-[300px]">
                  {/* Personal Acc */}
                  {activeAccordion === 'personal' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-3">
                      <span className="block text-xs font-bold text-slate-900 dark:text-slate-200">Contact Information</span>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={activeResume.personalInfo.name}
                          placeholder="Your full name"
                          onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                          className="bg-white dark:bg-slate-900 text-xs px-3 py-2 border rounded-lg w-full text-slate-900 dark:text-slate-100"
                        />
                        <input
                          type="email"
                          value={activeResume.personalInfo.email}
                          placeholder="Email address"
                          onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                          className="bg-white dark:bg-slate-900 text-xs px-3 py-2 border rounded-lg w-full text-slate-900 dark:text-slate-100"
                        />
                        <input
                          type="text"
                          value={activeResume.personalInfo.phone}
                          placeholder="Phone e.g. (555) 123-4567"
                          onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                          className="bg-white dark:bg-slate-900 text-xs px-3 py-2 border rounded-lg"
                        />
                        <input
                          type="text"
                          value={activeResume.personalInfo.location}
                          placeholder="City, State"
                          onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                          className="bg-white dark:bg-slate-900 text-xs px-3 py-2 border rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  {/* Summary Acc */}
                  {activeAccordion === 'summary' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-905 text-slate-900 dark:text-slate-200">Summary statement block</span>
                        <button
                          onClick={() => suggestRewriteForField(activeResume.personalInfo.professionalSummary, 'professionalSummary')}
                          className="text-xxs font-bold text-indigo-650 flex items-center gap-1.5"
                        >
                          <Sparkles className="h-3.5 w-3.5" /> Optimize Summary block
                        </button>
                      </div>
                      <textarea
                        value={activeResume.personalInfo.professionalSummary}
                        onChange={(e) => handlePersonalInfoChange('professionalSummary', e.target.value)}
                        placeholder="Write dynamic accomplishment points..."
                        className="w-full h-32 text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border focus:outline-none"
                      ></textarea>

                      {activeSuggestionText && (
                        <div className="p-3 bg-amber-50 dark:bg-slate-900/80 rounded-xl space-y-2 border">
                          <p className="text-xxs text-amber-900 dark:text-amber-200">{activeSuggestionText}</p>
                          <button
                            onClick={() => handleApplySuggestion(activeSuggestionText)}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-xxs px-3 py-1 rounded"
                          >
                            Apply Suggestion
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Work Acc */}
                  {activeAccordion === 'work' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-905 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-200">Work Experience Track</span>
                        <button onClick={addWork} className="text-xxs font-bold text-indigo-600">+ Add role</button>
                      </div>

                      <div className="space-y-4">
                        {activeResume.experience.map((w, idx) => (
                          <div key={w.id} className="bg-white dark:bg-slate-900 border rounded-xl p-4 relative space-y-3 shadow-sm">
                            <div className="flex justify-between items-center">
                              <span className="text-xxs font-mono uppercase text-slate-400">Company Row {idx+1}</span>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    if (idx > 0) {
                                      const copy = [...activeResume.experience];
                                      const temp = copy[idx];
                                      copy[idx] = copy[idx-1];
                                      copy[idx-1] = temp;
                                      setActiveResume(prev => ({ ...prev, experience: copy }));
                                    }
                                  }}
                                  className="p-1 hover:bg-slate-100 rounded text-slate-450"
                                  title="Move Up"
                                >
                                  <ArrowUp className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (idx < activeResume.experience.length - 1) {
                                      const copy = [...activeResume.experience];
                                      const temp = copy[idx];
                                      copy[idx] = copy[idx+1];
                                      copy[idx+1] = temp;
                                      setActiveResume(prev => ({ ...prev, experience: copy }));
                                    }
                                  }}
                                  className="p-1 hover:bg-slate-100 rounded text-slate-450"
                                  title="Move Down"
                                >
                                  <ArrowDown className="h-3 w-3" />
                                </button>
                                <button onClick={() => removeWork(w.id)} className="text-rose-500 hover:bg-rose-50 rounded" title="Remove Entry">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="Employer Name"
                                value={w.company}
                                onChange={(e) => updateWork(w.id, 'company', e.target.value)}
                                className="bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 text-xxs rounded border"
                              />
                              <input
                                type="text"
                                placeholder="Role Title"
                                value={w.role}
                                onChange={(e) => updateWork(w.id, 'role', e.target.value)}
                                className="bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 text-xxs rounded border"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="Start Date (e.g. 2024-01)"
                                value={w.startDate}
                                onChange={(e) => updateWork(w.id, 'startDate', e.target.value)}
                                className="bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 text-xxs rounded border"
                              />
                              <input
                                type="text"
                                placeholder="End Date (e.g. Present)"
                                value={w.endDate}
                                disabled={w.isCurrent}
                                onChange={(e) => updateWork(w.id, 'endDate', e.target.value)}
                                className="bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 text-xxs rounded border"
                              />
                            </div>
                            <div className="flex items-center gap-1">
                              <input
                                type="checkbox"
                                checked={w.isCurrent}
                                onChange={(e) => updateWork(w.id, 'isCurrent', e.target.checked)}
                                className="rounded"
                              />
                              <label className="text-xxs font-medium text-slate-500">I am currently working here</label>
                            </div>
                            <textarea
                              value={w.description}
                              placeholder="Describe your achievements (PAR criteria format)..."
                              onChange={(e) => updateWork(w.id, 'description', e.target.value)}
                              className="w-full h-20 text-xxs bg-slate-50 p-2 rounded-xl border resize-none focus:outline-none"
                            ></textarea>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education Acc */}
                  {activeAccordion === 'education' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-205">Education Track</span>
                        <button onClick={addEducation} className="text-xxs font-bold text-indigo-650">+ Add school</button>
                      </div>

                      <div className="space-y-4">
                        {activeResume.education.map((e) => (
                          <div key={e.id} className="bg-white dark:bg-slate-900 p-4 border rounded-xl relative space-y-3">
                            <button onClick={() => removeEducation(e.id)} className="absolute top-2 right-2 text-rose-500" title="Delete">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                            <input
                              type="text"
                              placeholder="Academic School Name"
                              value={e.school}
                              onChange={(e) => updateEducation(e.id, 'school', e.target.value)}
                              className="w-full text-xxs bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 border rounded"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="Degree (e.g. B.S.)"
                                value={e.degree}
                                onChange={(e) => updateEducation(e.id, 'degree', e.target.value)}
                                className="text-xxs bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 border rounded"
                              />
                              <input
                                type="text"
                                placeholder="Field / Major Study"
                                value={e.fieldOfStudy}
                                onChange={(e) => updateEducation(e.id, 'fieldOfStudy', e.target.value)}
                                className="text-xxs bg-slate-50 dark:bg-slate-850 px-2.5 py-1.5 border rounded"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Acc */}
                  {activeAccordion === 'skills' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-3">
                      <span className="block text-xs font-bold text-slate-900 dark:text-slate-200">Core metrics system skills</span>
                      <textarea
                        value={skillsRaw}
                        onChange={(e) => handleSkillsChange(e.target.value)}
                        placeholder="e.g., React, TypeScript, Teamwork, Microsoft POS, Communication (separate by commas)"
                        className="w-full h-24 text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border focus:outline-none"
                      ></textarea>
                    </div>
                  )}

                  {/* Secondary items Acc */}
                  {activeAccordion === 'secondary' && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-4">
                      {/* Cert */}
                      <div className="space-y-2 border-b border-white pb-3">
                        <span className="block text-xxs font-mono uppercase text-slate-400">Certifications</span>
                        <div className="space-y-2">
                          {activeResume.certifications.map(c => (
                            <div key={c.id} className="flex gap-2 items-center">
                              <input type="text" placeholder="Cert Name" value={c.name} onChange={(e) => updateCert(c.id, 'name', e.target.value)} className="bg-white dark:bg-slate-900 text-xxs p-1.5 rounded border flex-1" />
                              <button onClick={() => removeCert(c.id)} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          ))}
                          <button onClick={addCert} className="text-xxs text-indigo-600 font-bold">+ Add Cert</button>
                        </div>
                      </div>

                      {/* Lang */}
                      <div className="space-y-2 border-b border-white pb-3">
                        <span className="block text-xxs font-mono uppercase text-slate-400 font-bold">Languages</span>
                        {activeResume.languages.map(l => (
                          <div key={l.id} className="flex gap-2 items-center">
                            <input type="text" placeholder="Name" value={l.name} onChange={(e) => updateLanguage(l.id, 'name', e.target.value)} className="bg-white dark:bg-slate-900 text-xxs p-1.5 rounded border flex-1" />
                            <select value={l.proficiency} onChange={(e) => updateLanguage(l.id, 'proficiency', e.target.value)} className="bg-white dark:bg-slate-900 text-xxs rounded border">
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Fluent">Fluent</option>
                              <option value="Native">Native</option>
                            </select>
                            <button onClick={() => removeLanguage(l.id)} className="text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                          </div>
                        ))}
                        <button onClick={addLanguage} className="text-xxs text-indigo-600 font-bold">+ Add Language</button>
                      </div>

                      {/* Volunteer */}
                      <div className="space-y-2">
                        <span className="block text-xxs font-mono uppercase text-slate-400 font-bold">Volunteer Work</span>
                        {activeResume.volunteer.map(v => (
                          <div key={v.id} className="p-2 bg-white dark:bg-slate-900 border rounded-lg space-y-1 relative">
                            <button onClick={() => removeVolunteer(v.id)} className="absolute top-2 right-2 text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                            <input type="text" placeholder="Organization" value={v.organization} onChange={(e) => updateVolunteer(v.id, 'organization', e.target.value)} className="w-full text-xxs bg-slate-50 px-2 py-1 rounded border" />
                            <input type="text" placeholder="Role" value={v.role} onChange={(e) => updateVolunteer(v.id, 'role', e.target.value)} className="w-full text-xxs bg-slate-50 px-2 py-1 rounded border" />
                          </div>
                        ))}
                        <button onClick={addVolunteer} className="text-xxs text-indigo-605 text-indigo-605 text-indigo-600 font-bold">+ Add Volunteer</button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Left pane Diagnostic footer */}
                {spellingAlerts.length > 0 && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-300 rounded-xl space-y-2">
                    <span className="block text-xxs font-mono uppercase text-amber-800 font-bold flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" /> Spellcheck & Grammar alerts ({spellingAlerts.length})
                    </span>
                    <div className="space-y-1 max-h-24 overflow-y-auto">
                      {spellingAlerts.map((hint, idx) => (
                        <p key={idx} className="text-xxs text-amber-900 font-sans">
                          Potential typo: <strong className="line-through text-rose-500 font-mono">"{hint.word}"</strong> - Consider setting to <strong className="font-mono text-emerald-600">"{hint.correct}"</strong>. Description: {hint.expl}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* METHOD 3: CHATBOT ASSISTANT CONVERSATION INTERFACE */}
            {builderStep === 'method-3' && (
              <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800 shadow-sm flex flex-col justify-between min-h-[480px]" id="chat-interface">
                <div className="space-y-4">
                  {/* Assistant status header */}
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2 text-left">
                      <div className="h-9 w-9 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-900 dark:text-slate-100 leading-none">
                          AI Resume Specialist
                        </span>
                        <span className="text-xxs text-emerald-600 font-mono flex items-center gap-1 mt-0.5 leading-none">
                          ● Active Consulting Mode
                        </span>
                      </div>
                    </div>
                    <span className="text-xxs text-slate-400 font-mono">Autosave: active</span>
                  </div>

                  {/* Messages container list */}
                  <div className="h-80 overflow-y-auto space-y-3 p-2 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100" id="chat-messages-scroll">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex gap-2 max-w-[85%] ${
                          msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                        }`}
                      >
                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                            msg.sender === 'user'
                              ? 'bg-indigo-600 text-white rounded-tr-none'
                              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100/10 shadow-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}

                    {isAiTyping && (
                      <div className="flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-800 rounded-xl max-w-[100px] border">
                        <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full animate-bounce"></span>
                        <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full animate-bounce delay-100"></span>
                        <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full animate-bounce delay-200"></span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick replies suggested prompts */}
                <div className="space-y-3 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {chatCurrentStep === 0 && (
                      <>
                        <button onClick={() => setChatInput('David Vance')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 text-xxs font-medium rounded-lg transition cursor-pointer">"David Vance"</button>
                        <button onClick={() => setChatInput('Amara Torres')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 text-xxs font-medium rounded-lg transition cursor-pointer">"Amara Torres"</button>
                      </>
                    )}
                    {chatCurrentStep === 1 && (
                      <>
                        <button onClick={() => setChatInput('david.vance@gmail.com, (555) 888-2233')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"david.vance@gmail.com, (555) 888-2233"</button>
                      </>
                    )}
                    {chatCurrentStep === 2 && (
                      <>
                        <button onClick={() => setChatInput('Office Specialist')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"Office Specialist"</button>
                        <button onClick={() => setChatInput('Lead Software Developer')} className="px-2 py-1 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"Lead Software Developer"</button>
                        <button onClick={() => setChatInput('Main Customer Support Agent')} className="px-2 py-1 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"Customer Support Agent"</button>
                      </>
                    )}
                    {chatCurrentStep === 3 && (
                      <>
                        <button onClick={() => setChatInput('I took orders, clean shop, and helped customers')} className="px-2 py-1 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"took orders, clean shop, helped customers"</button>
                        <button onClick={() => setChatInput('I coded the websites and answered meetings')} className="px-2 py-1 bg-slate-100 dark:bg-slate-855 hover:bg-slate-205 text-slate-705 text-xxs font-medium rounded border transition cursor-pointer">"coded websites, attended meetings"</button>
                      </>
                    )}
                    {chatCurrentStep === 5 && (
                      <>
                        <button onClick={() => setChatInput('Yes, generate a strong profile summary!')} className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/25 dark:text-indigo-400 text-xxs font-bold rounded-lg transition cursor-pointer">"Yes, generate summary"</button>
                      </>
                    )}
                  </div>

                  {/* Input form panel */}
                  <div className="flex gap-2 items-center border border-slate-200 dark:border-slate-850 p-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                      placeholder="Type your reply to the assistant's questions here..."
                      className="flex-1 bg-transparent px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none placeholder:text-slate-450 font-sans"
                      id="chat-text-input"
                    />

                    {/* Microphone voice ready indicator */}
                    <button
                      onClick={() => alert('Speech microphone initialization synced - Voice Conversation Mode is fully structured and will trigger when third-party browser permissions are loaded.')}
                      className="p-1.5 text-slate-450 hover:text-indigo-650 cursor-pointer"
                      title="Simulate Voice Input Dialogue (Future Mode)"
                    >
                      <Mic className="h-4 w-4" />
                    </button>

                    <button
                      onClick={handleSendChatMessage}
                      className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xxs px-4 py-1.5 rounded-lg cursor-pointer transition shadow"
                      id="chat-send-btn"
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT 5 COLUMNS: STICKY RESUME RENDER REAL-TIME INTERACTION PREVIEW PANEL */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800 shadow-md space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800 dark:text-slate-100">
                  <FileCheck className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                  Live Resume Preview Area
                </div>

                {/* Strength level indicator */}
                <div className="flex items-center gap-1" title="Estimated resume strength based on ATS guidelines">
                  <span className="text-xxs font-mono text-slate-400">Score strength:</span>
                  <span className="text-xxs bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 px-1.5 py-0.5 rounded-full font-bold">
                    {activeResume.personalInfo.name && activeResume.personalInfo.professionalSummary ? 'Good' : 'Incomplete'}
                  </span>
                </div>
              </div>

              {/* PRINTABLE CSS BOX MARKUP */}
              <div
                id="printable-resume-sheet"
                className="bg-slate-50 dark:bg-slate-900 border border-slate-150 p-5 rounded-xl shadow-inner min-h-[480px] text-left text-slate-800 select-all overflow-y-auto max-h-[580px] font-sans"
              >
                {/* Personal block details */}
                <div className="text-center space-y-1 pb-3 border-b-2 border-slate-350 border-slate-300">
                  <h2 className="text-base font-bold text-slate-950 dark:text-slate-100 leading-none pb-1">
                    {activeResume.personalInfo.name || 'Your Full Name'}
                  </h2>
                  <p className="text-xxs text-slate-500 font-sans leading-relaxed">
                    {activeResume.personalInfo.email || 'your.email@domain.com'} | {activeResume.personalInfo.phone || '(555) 123-4567'}
                  </p>
                  <p className="text-xxs text-slate-400 leading-relaxed font-sans">
                    {activeResume.personalInfo.location || 'City, State'} | {activeResume.personalInfo.linkedin || 'linkedin.com/in/username'}
                  </p>
                </div>

                {/* Professional summary block */}
                {activeResume.personalInfo.professionalSummary && (
                  <div className="py-3 border-b border-dashed border-slate-250 border-slate-200">
                    <h3 className="text-xxs uppercase tracking-wider font-bold text-slate-900 dark:text-indigo-400 mb-1">
                      Professional Summary
                    </h3>
                    <p className="text-xxs leading-relaxed text-slate-700 dark:text-slate-300 font-sans">
                      {activeResume.personalInfo.professionalSummary}
                    </p>
                  </div>
                )}

                {/* Experience listing */}
                {activeResume.experience && activeResume.experience.length > 0 && (
                  <div className="py-3 border-b border-dashed border-slate-200">
                    <h3 className="text-xxs uppercase tracking-wider font-bold text-slate-900 dark:text-indigo-400 mb-1.5">
                      Professional Work History
                    </h3>
                    <div className="space-y-3">
                      {activeResume.experience.map((w) => (
                        <div key={w.id} className="space-y-1">
                          <div className="flex justify-between items-baseline">
                            <span className="text-xxs font-bold text-slate-900 dark:text-slate-150">
                              {w.role || 'Role Statement Title'}
                            </span>
                            <span className="text-xxs text-slate-450 dark:text-slate-400 font-mono">
                              {w.startDate || '2024'} - {w.isCurrent ? 'Present' : w.endDate || '2025'}
                            </span>
                          </div>
                          <p className="text-xxs font-semibold text-indigo-650 dark:text-indigo-350 italic leading-none">
                            {w.company || 'Enterprise Company Client'}
                          </p>
                          <p className="text-xxs leading-relaxed font-sans text-slate-650 dark:text-slate-350 whitespace-pre-line pl-1.5 border-l border-slate-300">
                            {w.description || 'Add custom milestone activities of PAR metric requirements to optimize this listing.'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education Section */}
                {activeResume.education && activeResume.education.length > 0 && (
                  <div className="py-3 border-b border-dashed border-slate-200">
                    <h3 className="text-xxs uppercase tracking-wider font-bold text-slate-900 dark:text-indigo-400 mb-1.5">
                      Academic Background
                    </h3>
                    <div className="space-y-2">
                      {activeResume.education.map((e) => (
                        <div key={e.id} className="flex justify-between items-start">
                          <div>
                            <span className="text-xxs font-bold text-slate-905 text-slate-900 dark:text-slate-100 block">
                              {e.school || 'Academic School Name'}
                            </span>
                            <span className="text-xxs text-slate-500 font-sans block">
                              {e.degree || 'Degree Title'}, {e.fieldOfStudy || 'Field / Major Study'}
                            </span>
                          </div>
                          <span className="text-xxs text-slate-400 font-mono">
                            {e.startDate} - {e.endDate}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills Grid */}
                {activeResume.skills && activeResume.skills.length > 0 && (
                  <div className="py-3 border-b border-dashed border-slate-200">
                    <h3 className="text-xxs uppercase tracking-wider font-bold text-slate-900 dark:text-indigo-400 mb-1">
                      Core Metrics System Skills
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {activeResume.skills.map((s, idx) => (
                        <span
                          key={idx}
                          className="text-xxs px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Secondary details details */}
                <div className="grid grid-cols-2 gap-4 py-3">
                  {/* Cert */}
                  {activeResume.certifications && activeResume.certifications.length > 0 && (
                    <div>
                      <h4 className="text-xxs uppercase tracking-wider font-bold text-slate-900 mb-1">Certifications</h4>
                      <div className="space-y-1">
                        {activeResume.certifications.map(c => (
                          <span key={c.id} className="block text-xxs font-sans text-slate-600">
                            🏆 {c.name || 'Cert License'} ({c.date || 'Year'})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Languages */}
                  {activeResume.languages && activeResume.languages.length > 0 && (
                    <div>
                      <h4 className="text-xxs uppercase tracking-wider font-bold text-slate-900 mb-1">Languages</h4>
                      <div className="space-y-1">
                        {activeResume.languages.map(l => (
                          <span key={l.id} className="block text-xxs font-sans text-slate-600">
                            🌐 {l.name}: {l.proficiency}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* COPY AND DOWNLOAD EXPORT TOOLBARS */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                <button
                  onClick={handleCopyText}
                  className="flex items-center justify-center gap-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-705 text-xxs font-bold rounded-lg cursor-pointer transition border"
                >
                  Copy Text
                </button>

                <button
                  onClick={handleDownloadTxt}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-705 text-xxs font-bold rounded-lg cursor-pointer transition border"
                >
                  TXT Copy
                </button>

                <button
                  onClick={handlePrintPDF}
                  className="flex items-center justify-center gap-1.5 py-2 px-4 bg-indigo-600 hover:bg-indigo-755 text-white text-xxs font-bold rounded-lg shadow-sm cursor-pointer transition"
                >
                  Print PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
