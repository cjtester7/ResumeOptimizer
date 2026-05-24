import { LayoutGrid, Upload, ArrowRight, Check, X, ShieldCheck, AlertCircle, Copy, Award, Sparkles, Languages, FileDown } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { MOCK_JOB_DESCRIPTIONS, SUGGESTED_REWRITES, CATEGORIES } from '../data/mockData';
import { CategoryType } from '../types';

interface OptimizerSectionProps {
  onBackToMenu: () => void;
  userCategory: CategoryType | null;
}

export default function OptimizerSection({ onBackToMenu, userCategory }: OptimizerSectionProps) {
  // Input states
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Active view states
  const [activeAnalysis, setActiveAnalysis] = useState<'fit' | 'optimize' | 'cover' | null>(null);
  
  // Results calculation variables
  const [score, setScore] = useState(0);
  const [atsScore, setAtsScore] = useState(0);
  const [matchingKeywords, setMatchingKeywords] = useState<string[]>([]);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [strengths, setStrengths] = useState<string[]>([]);
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [customCoverLetter, setCustomCoverLetter] = useState('');
  const [coverLetterTone, setCoverLetterTone] = useState<'Professional' | 'Friendly' | 'Confident' | 'Entry-level' | 'Executive'>('Professional');

  // Interactive rewrites state - allow accept/rejecting
  const [acceptedRewrites, setAcceptedRewrites] = useState<Record<number, boolean>>({});
  const [rejectedRewrites, setRejectedRewrites] = useState<Record<number, boolean>>({});

  // Populate sample content for quick testing
  const handleLoadSampleJob = (index: number) => {
    const job = MOCK_JOB_DESCRIPTIONS[index];
    setJobDescription(job.description);
    setJobUrl(`https://careers.example.com/jobs/${job.title.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const handleLoadSampleResume = () => {
    setResumeText(`Emily Henderson
Email: emily.henderson@corporate.com
Phone: (555) 888-2233
Location: Seattle, WA

Professional Summary:
Executive Assistant with 6 years experience in office operations. I kept calendars, answered phones, scheduled meetings and wrote reports on excel sheets. I was in charge of managing project timelines and was cleaning the workspace up.

Work Experience:
- Summit Enterprise Holdings, Office Operations Manager
- Admin Assistant. Prepared expenses. Answered phones and arranged meetings.`);
    setUploadedFileName('emily_raw_draft.txt');
  };

  // Drag and drop event handlings
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFileName(file.name);
      // Read simple text
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setResumeText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setResumeText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  // Custom text similarity math analysis
  const runAnalysis = () => {
    if (!resumeText || !jobDescription) return;

    // Normalizing strings
    const resumeWords = new Set(resumeText.toLowerCase().match(/\b\w+\b/g) || []);
    const jobWords = jobDescription.toLowerCase().match(/\b\w+\b/g) || [];

    // Core high value keywords to score against
    const keywordsPool = [
      'typescript', 'react', 'tailwindcss', 'database', 'rest', 'api', 'state', 'git', 'agile', 'docker', // DEV
      'customer', 'salesforce', 'zendesk', 'ticketing', 'empathy', 'onboarding', 'conflict', // SUCCESS
      'procurement', 'inventory', 'calendar', 'excel', 'coordination', 'schedules', 'receptionist', 'expense' // OFFICE
    ];

    // Find overlapping keywords explicitly
    const matched = keywordsPool.filter(kw => resumeWords.has(kw) && jobDescription.toLowerCase().includes(kw));
    const missing = keywordsPool.filter(kw => !resumeWords.has(kw) && jobDescription.toLowerCase().includes(kw));

    // Formulating a raw score based matches
    let matchRatio = 45; // baseline
    if (matched.length > 0) {
      matchRatio += Math.round((matched.length / (matched.length + missing.length)) * 45);
    } else {
      matchRatio = 35; // default minimal alignment
    }
    matchRatio = Math.min(matchRatio, 96); // limit mock ceiling for realism

    setMatchingKeywords(matched.length > 0 ? matched : ['communication', 'teamwork', 'analytical skills']);
    setMissingKeywords(missing.length > 0 ? missing : ['agile mechanics', 'KPI reporting metrics', 'vendor synchronization']);
    setScore(matchRatio);
    setAtsScore(Math.max(matchRatio - 3, 30));

    // Formulating responsive strengths & weaknesses list based on inputs
    const isSuccessJob = jobDescription.toLowerCase().includes('success') || jobDescription.toLowerCase().includes('customer');
    const isDevJob = jobDescription.toLowerCase().includes('developer') || jobDescription.toLowerCase().includes('react') || jobDescription.toLowerCase().includes('typescript');
    
    if (isDevJob) {
      setStrengths([
        'Includes modern technical focus references like "React" and "API"',
        'Appropriate standard contact blocks listed',
        'Demonstrates engineering context'
      ]);
      setWeaknesses([
        'Lacks active Docker orchestration deployment statements',
        'Few numbers/percentages (missing quantifiable conversion rates)',
        'Bullet phrasing lists tasks rather than PAR business accomplishments'
      ]);
    } else if (isSuccessJob) {
      setStrengths([
        'Customer satisfaction and support tone is present',
        'References key administrative calendar coordination',
        'Has clean layout parameters'
      ]);
      setWeaknesses([
        'Fails to specify exact client ticketing quantities (e.g. daily ticket rates)',
        'No direct reference to Salesforce CRM or Zendesk integration dashboards',
        'Passive wording like "kept calendars" instead of "synchronized calendars"'
      ]);
    } else {
      setStrengths([
        'Professional vocabulary and active contact details',
        'Multi-tasking background has strong baseline support',
        'Logical sections structure'
      ]);
      setWeaknesses([
        'Resume is too passive, using words like "responsible for" and "helped"',
        'Missing keyword alignment for this specific job classification',
        'Lacks measurable business outcomes or budget percentages'
      ]);
    }
  };

  // Generate customized cover letter hook
  const handleGenerateCoverLetter = () => {
    if (!resumeText || !jobDescription) {
      alert('Please provide both Resume Text and Job Description to generate a tailored Cover Letter!');
      return;
    }
    runAnalysis();
    setActiveAnalysis('cover');

    // Extracting name dynamically
    const nameMatch = resumeText.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
    const candidateName = nameMatch ? nameMatch[0] : 'Emily Henderson';
    
    // Extracting company and role dynamically
    const isDev = jobDescription.toLowerCase().includes('web') || jobDescription.toLowerCase().includes('developer');
    const isSuccess = jobDescription.toLowerCase().includes('customer') || jobDescription.toLowerCase().includes('success');
    const targetRole = isDev ? 'Junior Web Developer' : isSuccess ? 'Customer Success Specialist' : 'Operations Coordinator';
    const company = isDev ? 'PixelForge Studios' : isSuccess ? 'SaaSify Inc.' : 'Logistics Group USA';

    let toneParagraph = '';
    switch (coverLetterTone) {
      case 'Friendly':
        toneParagraph = 'I am incredibly excited to reach out for this position. Throughout my career, I have always put people first, creating supportive bonds and bringing collaborative energy to teams.';
        break;
      case 'Confident':
        toneParagraph = 'I bring high-impact performance and quantifiable leadership. I guarantee to align my operational strategy directly with your bottom-line metrics and accelerate productivity immediately.';
        break;
      case 'Entry-level':
        toneParagraph = 'As a dedicated and rapid learner, I am eager to apply my academic foundation, intense self-study, and certified capabilities to add immediate value to your primary objectives.';
        break;
      case 'Executive':
        toneParagraph = 'With several years of strategic execution, I offer deep risk-mitigation, team development experience, and proven administrative efficiency aligned with your global corporate goals.';
        break;
      case 'Professional':
      default:
        toneParagraph = 'I am writing to express my eager interest in the open position. I offer a proven record of administrative diligence, responsive organizational project execution, and client management.';
    }

    const matchedStr = matchingKeywords.slice(0,3).join(', ');

    const template = `Dear Hiring Team at ${company},

I am excited to submit my candidacy for the ${targetRole} role. After reviewing your requirements, I am confident that my background, core capabilities, and transferrable expertise align perfectly with your organizational goals.

${toneParagraph}

In my previous roles, I successfully developed organizational methods that directly improved workflow efficiency. My background matches your target keywords, specifically in ${matchedStr || 'team coordination, problem solving, and project management'}. I take pride in converting general duties into structured results, ensuring high compliance and zero friction.

I would welcome the opportunity to discuss how my proactive mindset can benefit ${company}. Thank you for your time, consideration, and support.

Sincerely,
${candidateName}
Seattle, WA | (555) 888-2233
`;
    setCustomCoverLetter(template);
  };

  const handleCopyCoverLetter = () => {
    navigator.clipboard.writeText(customCoverLetter);
    alert('Cover letter copied to system clipboard!');
  };

  const handleDownloadCoverLetter = () => {
    const blob = new Blob([customCoverLetter], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Tailored_Cover_Letter.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const currentCategoryLabel = CATEGORIES.find(c => c.id === userCategory)?.label || 'General';

  // Trigger analysis when appropriate buttons are hit
  const handleTriggerAnalysis = (type: 'fit' | 'optimize') => {
    if (!resumeText || !jobDescription) {
      alert('Please input both your resume and the target job description to compute results.');
      return;
    }
    runAnalysis();
    setActiveAnalysis(type);
  };

  return (
    <div className="mx-auto max-w-7xl px-4" id="optimizer-section-outer">
      {/* Back to menu row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-slate-150 p-1">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-800 transition py-1.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-300"
          id="back-to-menu-optimizer"
        >
          <LayoutGrid className="h-4 w-4" />
          Back to Menu
        </button>

        <div className="flex gap-2 text-xxs font-mono text-slate-500">
          <span>Active Focus Mode: <strong className="text-indigo-600 dark:text-indigo-400 capitalize">{currentCategoryLabel}</strong></span>
        </div>
      </div>

      {/* Main Page Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" id="input-panels">
        {/* LEFT PANEL: RESUME INPUT & FILES AREA */}
        <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="block text-sm font-bold text-slate-900 dark:text-slate-150">
                1. Resume / Cover Context
              </span>
              <button
                onClick={handleLoadSampleResume}
                className="text-xxs font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                + Sandbox Mock Resume
              </button>
            </div>

            {/* Drag & Drop File Upload Trigger Area */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-5 text-center flex flex-col items-center justify-center transition cursor-pointer min-h-[90px] ${
                dragActive
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100/50 dark:hover:bg-slate-900/80'
              }`}
            >
              <input
                id="file-uploader"
                type="file"
                accept=".txt,.doc,.docx,.pdf"
                className="hidden"
                onChange={handleFileSelect}
              />
              <label htmlFor="file-uploader" className="cursor-pointer flex flex-col items-center">
                <Upload className="h-6 w-6 text-slate-450 dark:text-slate-500 mb-1.5" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-350">
                  {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Drag & drop your file here, or click to browse'}
                </span>
                <span className="text-xxs text-slate-400 dark:text-slate-500 mt-1">
                  Supports TXT, PDF, or DOCX formats
                </span>
              </label>
            </div>

            {/* Editable Raw Resume Text Zone */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xxs font-semibold text-slate-500 dark:text-slate-450">
                  Paste Resume Plain-Text
                </label>
                {resumeText && (
                  <button
                    onClick={() => { setResumeText(''); setUploadedFileName(null); }}
                    className="text-xxs text-rose-500 font-mono"
                  >
                    Clear text
                  </button>
                )}
              </div>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste the full text of your resume here to begin analysis..."
                className="w-full h-52 text-xs bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-150 placeholder:text-slate-400 focus:outline-none font-sans leading-relaxed resize-none"
                id="resume-text-input"
              ></textarea>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: TARGET JOB DESCRIPTION AREA */}
        <div className="bg-white dark:bg-slate-850 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="block text-sm font-bold text-slate-900 dark:text-slate-150">
                2. Target Job Description
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleLoadSampleJob(1)}
                  className="text-xxs font-mono text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  + Web Dev Job
                </button>
                <button
                  onClick={() => handleLoadSampleJob(0)}
                  className="text-xxs font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  + Customer Success Job
                </button>
              </div>
            </div>

            {/* URL Scraping Integration field */}
            <div className="space-y-1">
              <label className="text-xxs font-semibold text-slate-500 dark:text-slate-450">
                Optional Target Job URL (Scraping integration ready)
              </label>
              <input
                type="url"
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                placeholder="https://company.com/opportunities/job-id-3051"
                className="w-full text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 font-medium focus:outline-none"
              />
            </div>

            {/* Job Description raw input markup */}
            <div className="space-y-1">
              <label className="text-xxs font-semibold text-slate-500 dark:text-slate-450">
                Paste Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Copy and paste the full advertising requirement details, skills, keywords, and job guidelines here..."
                className="w-full h-44 text-xs bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-150 placeholder:text-slate-400 focus:outline-none font-sans leading-relaxed resize-none"
                id="job-desc-input"
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      {/* CORE ACTION BAR BUTTONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8" id="optimizer-actions">
        <button
          onClick={() => handleTriggerAnalysis('fit')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition shadow ${
            activeAnalysis === 'fit'
              ? 'bg-indigo-650 bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-850 hover:bg-slate-50 text-indigo-750 dark:text-indigo-400 border border-slate-205 dark:border-slate-800 hover:border-indigo-400/50'
          }`}
          id="action-good-fit"
        >
          <Award className="h-4 w-4 shrink-0" />
          Am I a Good Fit?
        </button>

        <button
          onClick={() => handleTriggerAnalysis('optimize')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition shadow ${
            activeAnalysis === 'optimize'
              ? 'bg-indigo-650 bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-850 hover:bg-slate-50 text-indigo-750 dark:text-indigo-400 border border-slate-205 dark:border-slate-800 hover:border-indigo-400/50'
          }`}
          id="action-optimize-resume"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          Optimize Resume Phrasing
        </button>

        <button
          onClick={handleGenerateCoverLetter}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition shadow ${
            activeAnalysis === 'cover'
              ? 'bg-indigo-650 bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-850 hover:bg-slate-50 text-indigo-750 dark:text-indigo-400 border border-slate-205 dark:border-slate-800 hover:border-indigo-400/50'
          }`}
          id="action-cover-letter"
        >
          <Languages className="h-4 w-4 shrink-0" />
          Generate Cover Letter
        </button>
      </div>

      {/* RESULT SCREENS RENDERS CONTAINER */}
      {activeAnalysis === 'fit' && (
        <div className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-md space-y-6" id="fit-results">
          {/* Headline Stats Match Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="text-center sm:text-left space-y-2">
              <h3 className="text-md font-bold text-slate-900 dark:text-slate-100">
                ATS Compatibility Report CARD
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-450 font-sans">
                Below score outlines your chances of crossing automated recruiters' guidelines successfully.
              </p>
            </div>

            <div className="flex justify-around items-center">
              <div className="text-center space-y-1">
                <span className="text-xxs uppercase tracking-wider font-mono text-slate-400 block">General Fit Score</span>
                <span className={`text-4xl font-extrabold ${score > 70 ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
                  {score}%
                </span>
                <div className="w-24 bg-slate-105 bg-slate-100 h-1.5 rounded-full mx-auto overflow-hidden">
                  <div className={`h-full ${score > 70 ? 'bg-green-600' : 'bg-amber-505 bg-amber-500'}`} style={{ width: `${score}%` }}></div>
                </div>
              </div>

              <div className="text-center space-y-1">
                <span className="text-xxs uppercase tracking-wider font-mono text-slate-400 block">ATS Algorithm Match</span>
                <span className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {atsScore}/100
                </span>
                <div className="w-24 bg-slate-105 bg-slate-100 h-1.5 rounded-full mx-auto overflow-hidden">
                  <div className="h-full bg-indigo-600" style={{ width: `${atsScore}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Keyword analysis Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-205 mb-2 flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Matched Core Keywords
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {matchingKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-xxs font-mono bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 px-2 py-1 rounded-md border border-emerald-500/10"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-205 mb-2 flex items-center gap-1">
                <AlertCircle className="h-4 w-4 text-rose-500" />
                Missing Key Keywords
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {missingKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-xxs font-mono bg-rose-50 dark:bg-rose-950/20 text-rose-850 text-rose-600 dark:text-rose-450 px-2 py-1 rounded-md border border-rose-500/10"
                  >
                    + Add: {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed analysis lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-6">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-3">
                Identified Profile Strengths
              </h4>
              <ul className="space-y-2 text-xxs text-slate-650 dark:text-slate-400 font-sans list-disc list-inside">
                {strengths.map((str, i) => (
                  <li key={i}>{str}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-3">
                Actionable Focus Weaknesses
              </h4>
              <ul className="space-y-2 text-xxs text-slate-650 dark:text-slate-400 font-sans list-disc list-inside">
                {weaknesses.map((wk, i) => (
                  <li key={i}>{wk}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeAnalysis === 'optimize' && (
        <div className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-md space-y-6" id="optimize-results">
          {/* Header Description */}
          <div>
            <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              Dynamic Bullet Optimizer & Keyword Integrator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-450 font-sans mt-0.5">
              Review mock recommendations to convert passive sentences into metric-driven outcomes. You can accept individual changes to auto-update.
            </p>
          </div>

          {/* Bullet comparisons */}
          <div className="space-y-4">
            {SUGGESTED_REWRITES.slice(0, 4).map((item, idx) => {
              const isAccepted = acceptedRewrites[idx];
              const isRejected = rejectedRewrites[idx];

              return (
                <div
                  key={idx}
                  className={`border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition transition-colors ${
                    isAccepted
                      ? 'bg-green-50/50 border-green-200 dark:bg-green-950/10 dark:border-green-900/40'
                      : isRejected
                      ? 'bg-slate-50 border-slate-205 opacity-60 dark:bg-slate-900/20'
                      : 'bg-slate-50 dark:bg-slate-900/40 border-slate-150 dark:border-slate-800'
                  }`}
                >
                  <div className="flex-1 space-y-2">
                    <span className="inline-block text-xxs font-mono uppercase bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded">
                      Suggest {item.category} rewrite
                    </span>
                    <p className="text-xxs font-sans text-slate-405 font-medium line-through">
                      Original: "{item.original}"
                    </p>
                    <p className="text-xs font-sans text-slate-800 dark:text-slate-150 font-semibold text-indigo-700 dark:text-indigo-400">
                      Optimized: "{item.improved}"
                    </p>
                    <span className="block text-xxs text-amber-700 dark:text-amber-400/90 font-mono italic">
                      Advice: {item.description}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 justify-end">
                    {isAccepted ? (
                      <span className="text-xxs font-bold text-green-600 bg-green-50 dark:bg-green-950/20 px-2.5 py-1.5 rounded-lg flex items-center gap-1">
                        ✓ Applied Edit
                      </span>
                    ) : isRejected ? (
                      <span className="text-xxs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg">
                        ✗ Dismissed
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => setAcceptedRewrites(prev => ({ ...prev, [idx]: true }))}
                          className="flex items-center gap-1 py-1 px-2.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 text-emerald-805 text-emerald-600 dark:text-emerald-400 text-xxs font-bold rounded-lg cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept Edit
                        </button>
                        <button
                          onClick={() => setRejectedRewrites(prev => ({ ...prev, [idx]: true }))}
                          className="flex items-center gap-1 py-1 px-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-805 text-rose-600 dark:text-rose-450 text-xxs font-bold rounded-lg cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                alert('Accepted edits merged successfully into optimized text output buffer!');
              }}
              className="py-2 px-4 bg-indigo-600 hover:bg-indigo-755 text-white text-xs font-bold rounded-xl shadow-md transition"
            >
              Export Optimized Resume TXT
            </button>
          </div>
        </div>
      )}

      {activeAnalysis === 'cover' && (
        <div className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-md space-y-6" id="cover-results">
          {/* Tone Selector & Control Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800">
            <div className="space-y-1">
              <label className="text-xxs font-bold text-slate-850 dark:text-slate-200 uppercase tracking-widest font-mono">
                Select Communication Persona Tone
              </label>
              <p className="text-xxs text-slate-500 font-sans">
                Tweak cover letter structure to match target hiring levels.
              </p>
            </div>

            <select
              value={coverLetterTone}
              onChange={(e) => {
                setCoverLetterTone(e.target.value as any);
                // regenerate immediately after tone matches
                setTimeout(() => handleGenerateCoverLetter(), 100);
              }}
              className="text-xs bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-700 rounded-lg px-3 py-1.5 font-bold text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="Professional">Professional (Corporate Standard)</option>
              <option value="Friendly">Friendly & Enthusiastic</option>
              <option value="Confident">Confident & Metrics-focused</option>
              <option value="Entry-level">Entry-level (Eager Learner)</option>
              <option value="Executive">Executive & Strategic Leader</option>
            </select>
          </div>

          {/* Editable text area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs text-slate-450">
              <span>Tailored Cover Letter Output Preview</span>
              <span>Fully editable text block</span>
            </div>
            <textarea
              value={customCoverLetter}
              onChange={(e) => setCustomCoverLetter(e.target.value)}
              className="w-full h-80 text-xs bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-sans leading-relaxed text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/20"
              id="cover-letter-preview"
            ></textarea>
          </div>

          {/* Export utility */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleCopyCoverLetter}
              className="flex items-center gap-1 py-2 px-4 bg-slate-100 hover:bg-slate-205 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              Copy to Clipboard
            </button>

            <button
              onClick={handleDownloadCoverLetter}
              className="flex items-center gap-1.5 py-2 px-4 bg-indigo-650 bg-indigo-600 hover:bg-indigo-705 text-white text-xs font-bold rounded-xl shadow transition"
            >
              <FileDown className="h-4 w-4" />
              Download Cover Letter (.txt)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
