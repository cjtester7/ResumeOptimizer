import { Linkedin, Briefcase, Globe, Database, Bot } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 flex flex-col items-center gap-4">
        {/* Future Integrations / Architecture Readines Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1">
            <Linkedin className="h-3 w-3" />
            LinkedIn Import Sync (Active API Setup Ready)
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3 w-3" />
            Indeed Integration Hooks
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Globe className="h-3 w-3" />
            Multi-Language Support Mode
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Database className="h-3 w-3" />
            SQLite / LocalStorage Core Cache
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Bot className="h-3 w-3" />
            Gemini & OpenAI API Proxy Adaptable
          </span>
        </div>

        {/* Legal / Info */}
        <p className="text-xs text-slate-400 dark:text-slate-500 font-sans">
          &copy; {new Date().getFullYear()} Resume Optimizer. Fully compatible with modern Applicant Tracking Systems (ATS) guidelines and compliant with WCAG access criteria.
        </p>
      </div>
    </footer>
  );
}
