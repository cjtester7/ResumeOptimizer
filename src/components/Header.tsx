import { FileText, Moon, Sun, HelpCircle, LayoutGrid } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentSection: string;
  setCurrentSection: (section: string) => void;
  showOnboarding: boolean;
  toggleOnboarding: () => void;
}

export default function Header({
  darkMode,
  toggleDarkMode,
  currentSection,
  setCurrentSection,
  showOnboarding,
  toggleOnboarding
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-rose-500/10 bg-slate-50/90 dark:bg-slate-900/90 py-3 px-4 backdrop-blur-md transition-colors duration-300 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Brand Logo & Title */}
        <button
          onClick={() => setCurrentSection('main-menu')}
          className="flex items-center gap-2 text-left group transition duration-300"
          id="brand-logo-btn"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 pb-0.5 leading-none">
              Resume Optimizer
            </span>
            <span className="block text-xxs font-mono tracking-widest text-indigo-600 dark:text-indigo-400 uppercase leading-none">
              Smart ATS Engine
            </span>
          </div>
        </button>

        {/* Navigation Items (Middle) */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => setCurrentSection('main-menu')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              currentSection === 'main-menu'
                ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setCurrentSection('builder')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              currentSection === 'builder'
                ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Build Resume
          </button>
          <button
            onClick={() => setCurrentSection('optimizer')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              currentSection === 'optimizer'
                ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            ATS Optimizer
          </button>
          <button
            onClick={() => setCurrentSection('drafts')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              currentSection === 'drafts'
                ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Saved Drafts
          </button>
        </nav>

        {/* Right Corner Buttons */}
        <div className="flex items-center gap-2">
          {/* Onboarding tips status indicator */}
          <button
            onClick={toggleOnboarding}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              showOnboarding
                ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
            title="Toggle Onboarding Guide"
            id="toggle-onboarding-btn"
          >
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Tips: {showOnboarding ? 'On' : 'Off'}</span>
          </button>

          {/* Dark Mode Tone Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
            aria-label="Toggle High-Contrast Dark Mode"
            id="dark-mode-toggle-btn"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Quick Menu Button for Mobile */}
          <button
            onClick={() => setCurrentSection('main-menu')}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
            title="Back to Main Menu"
          >
            <LayoutGrid className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
