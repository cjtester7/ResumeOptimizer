import { LayoutGrid, BookOpen, MessageSquare, ChevronDown } from 'lucide-react';
import React, { useState } from 'react';

interface HelpSectionProps {
  onBackToMenu: () => void;
}

export default function HelpSection({ onBackToMenu }: HelpSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is an ATS (Applicant Tracking System), and why does it matter?",
      a: "An ATS is software used by employers to scan resumes and filter candidates based on keywords. If your resume does not match the skills, certifications, and phrasing mentioned in the job description, it may be automatically rejected, even if you are qualified. Our Resume Optimizer is designed specifically to solve this problem."
    },
    {
      q: "What is the difference between a high-school or ESL template and an office professional template?",
      a: "Each template shapes the tone and emphasis of your structure. For instance, high school templates downplay long career listings and replace them with clubs and projects. ESL profiles include multilingual assets and focus heavily on correcting grammar tenses, active voice verbs, and clarity."
    },
    {
      q: "Can I download my finished resume in PDF or DOCX format?",
      a: "Yes! At the end of both the Step-by-Step and Full Form builders, we generate standard clean printable styling sheets. You can instantly copy the raw plain text, download a structured TXT copy, or click print/export to PDF with absolute formatting integrity."
    },
    {
      q: "What is a 'PAR' or accomplishment-focused statement?",
      a: "PAR stands for Problem-Action-Result. Rather than listing boring tasks (e.g., 'Cleaned shop'), PAR focuses on measurable impacts (e.g., 'Designed dynamic clean schedules, reducing floor audit prep work by 15%'). This is what triggers immediate positive responses from recruiters."
    }
  ];

  const glossary = [
    { term: 'Chronological Layout', desc: 'A structure highlighting jobs in reverse date sequence. Ideal for continuous paths.' },
    { term: 'Functional Layout', desc: 'Grouping experience by specific expertise nodes rather than chronology. Recommended for career changers.' },
    { term: 'Action Verbs', desc: 'Powerful dynamic terms (e.g., Architected, Spearheaded, Optimized) that demonstrate high initiative.' },
    { term: 'ATS Keywords', desc: 'The nouns and specific services standard in top-tier industry advertisements (e.g., POS, TypeScript, Gantt).' }
  ];

  return (
    <div className="mx-auto max-w-4xl" id="help-section-outer">
      {/* Back to Menu Action bar */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-800 transition py-1.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-300"
          id="back-to-menu-help"
        >
          <LayoutGrid className="h-4 w-4" />
          Back to Menu
        </button>
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
          Knowledge Base (FAQ)
        </span>
      </div>

      <div className="space-y-8" id="faq-inner-container">
        {/* Banner/Introduction */}
        <div className="rounded-2xl bg-gradient-to-r from-sky-500/10 to-indigo-500/10 dark:from-sky-500/5 dark:to-indigo-500/5 p-6 border border-slate-200/40 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Resume Builder Glossary & FAQ
          </h2>
          <p className="mt-2 text-sm text-slate-650 dark:text-slate-450 leading-relaxed font-sans">
            Need advice on ATS optimization or how to outline statements? Check out the quick guide below to boost your career.
          </p>
        </div>

        {/* FAQ Accordions */}
        <section className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/80 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-1.5">
            <MessageSquare className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border-b border-slate-100 dark:border-slate-800 last:border-0 pb-3 last:pb-0"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between py-2 text-left font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-650 dark:hover:text-indigo-400 transition"
                >
                  <span className="text-sm">{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400/90 leading-relaxed font-sans pl-1 border-l-2 border-indigo-500/40">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Glossary of Industry Terms */}
        <section className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/80 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 mb-4">
            Glossary of Core Resume Terms
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {glossary.map((term, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                <span className="block text-xs font-bold text-slate-950 dark:text-slate-200">
                  {term.term}
                </span>
                <span className="mt-1 block text-xxs text-slate-500 dark:text-slate-450 font-sans leading-relaxed">
                  {term.desc}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
