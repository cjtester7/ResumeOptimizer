/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import OnboardingHelp from './components/OnboardingHelp';
import HelpSection from './components/HelpSection';
import SettingsSection from './components/SettingsSection';
import DraftsSection from './components/DraftsSection';
import OptimizerSection from './components/OptimizerSection';
import ResumeBuilderSection from './components/ResumeBuilderSection';

import { AppSettings, ResumeData, SavedDraft, CategoryType } from './types';
import { MOCK_DRAFTS, EMPTY_RESUME, CATEGORY_TEMPLATES } from './data/mockData';
import { Sparkles, FileText, Settings, BadgeHelp, ClipboardSignature, SearchCode } from 'lucide-react';

export default function App() {
  // Global View / Navigation Control State
  const [currentSection, setCurrentSection] = useState<string>('main-menu');

  // Persistence Key Identizers
  const DRAFTS_CACHE_KEY = 'resume_optimizer_drafts_v1';
  const SETTINGS_CACHE_KEY = 'resume_optimizer_settings_v1';
  const ACTIVE_RESUME_KEY = 'resume_optimizer_activeresume_v1';
  const CATEGORY_CACHE_KEY = 'resume_optimizer_category_v1';

  // State: Saved Drafts Lists
  const [drafts, setDrafts] = useState<SavedDraft[]>([]);
  // State: Config Settings
  const [settings, setSettings] = useState<AppSettings>({
    darkMode: false,
    autoSaveEnabled: true,
    autoSaveInterval: 10,
    writingTone: 'Professional',
    atsOptimizationLevel: 'Standard'
  });
  // State: Currently active workspace resume
  const [activeResume, setActiveResume] = useState<ResumeData>(EMPTY_RESUME);
  // State: Persona Profile Survey Category
  const [activeCategory, setActiveCategory] = useState<CategoryType | null>(null);

  // Onboarding status guide banner
  const [showOnboarding, setShowOnboarding] = useState<boolean>(true);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // 1. Initial configuration load & setup
  useEffect(() => {
    // A. Load Settings
    const cachedSettings = localStorage.getItem(SETTINGS_CACHE_KEY);
    if (cachedSettings) {
      try {
        const parsed = JSON.parse(cachedSettings);
        setSettings(parsed);
      } catch (e) {
        console.error("Failed to restore settings cache", e);
      }
    }

    // B. Load Drafts
    const cachedDrafts = localStorage.getItem(DRAFTS_CACHE_KEY);
    if (cachedDrafts) {
      try {
        const parsed = JSON.parse(cachedDrafts);
        setDrafts(parsed);
      } catch (e) {
        setDrafts(MOCK_DRAFTS);
      }
    } else {
      // Seed default examples
      setDrafts(MOCK_DRAFTS);
      localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(MOCK_DRAFTS));
    }

    // C. Load Active Resume
    const cachedResume = localStorage.getItem(ACTIVE_RESUME_KEY);
    if (cachedResume) {
      try {
        setActiveResume(JSON.parse(cachedResume));
      } catch {
        setActiveResume(CATEGORY_TEMPLATES['office']); // fallback default
      }
    } else {
      setActiveResume(CATEGORY_TEMPLATES['office']);
    }

    // D. Load User Selected Category
    const cachedCat = localStorage.getItem(CATEGORY_CACHE_KEY);
    if (cachedCat) {
      setActiveCategory(cachedCat as CategoryType);
    } else {
      setActiveCategory('office');
    }
  }, []);

  // 2. Synchronize HTML Dark Mode tags to align with settings
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(settings));
  }, [settings]);

  // 3. Save active resume when modified (Autosave Core logic)
  useEffect(() => {
    if (activeResume && activeResume !== EMPTY_RESUME) {
      localStorage.setItem(ACTIVE_RESUME_KEY, JSON.stringify(activeResume));
    }
  }, [activeResume]);

  useEffect(() => {
    if (activeCategory) {
      localStorage.setItem(CATEGORY_CACHE_KEY, activeCategory);
    }
  }, [activeCategory]);

  // 4. Set interval timer for background autosave alerts
  useEffect(() => {
    if (!settings.autoSaveEnabled) return;

    const interval = setInterval(() => {
      // Background draft save execution
      handleTriggerAutosave();
    }, settings.autoSaveInterval * 1000);

    return () => clearInterval(interval);
  }, [activeResume, drafts, settings, activeCategory]);

  // Core handler to compile active draft & write to drafts listing
  const handleTriggerAutosave = (statusMessage = 'Draft automatically saved') => {
    if (!activeResume || activeResume === EMPTY_RESUME) return;

    const activeTitle = activeResume.personalInfo.name
      ? `${activeResume.personalInfo.name}'s Profile`
      : 'Untitled Draft';

    const currentDraftId = 'active-session-draft';

    setDrafts((prev) => {
      const exists = prev.find((d) => d.id === currentDraftId);
      let updated: SavedDraft[];

      if (exists) {
        updated = prev.map((d) =>
          d.id === currentDraftId
            ? {
                ...d,
                title: activeTitle,
                category: activeCategory,
                lastEdited: new Date().toISOString(),
                resume: activeResume,
                progress: activeResume.personalInfo.name ? 90 : 40
              }
            : d
        );
      } else {
        updated = [
          {
            id: currentDraftId,
            title: activeTitle,
            category: activeCategory,
            lastEdited: new Date().toISOString(),
            progress: activeResume.personalInfo.name ? 90 : 40,
            resume: activeResume
          },
          ...prev
        ];
      }
      localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(updated));
      return updated;
    });

    // Alert feedback toast line info
    setSyncNotice(statusMessage);
    setTimeout(() => setSyncNotice(null), 2500);
  };

  // Draft operations actions
  const handleSelectDraft = (draftId: string) => {
    const found = drafts.find((d) => d.id === draftId);
    if (found) {
      setActiveResume(JSON.parse(JSON.stringify(found.resume)));
      setActiveCategory(found.category);
      setCurrentSection('builder');
      
      setSyncNotice(`Loaded session: "${found.title}"`);
      setTimeout(() => setSyncNotice(null), 2000);
    }
  };

  const handleDeleteDraft = (draftId: string) => {
    const updated = drafts.filter((d) => d.id !== draftId);
    setDrafts(updated);
    localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(updated));
  };

  const handleDuplicateDraft = (draftId: string) => {
    const source = drafts.find((d) => d.id === draftId);
    if (source) {
      const duplicate: SavedDraft = {
        ...JSON.parse(JSON.stringify(source)),
        id: `d-dup-${Date.now()}`,
        title: `${source.title} (Copy)`,
        lastEdited: new Date().toISOString()
      };
      const updated = [duplicate, ...drafts];
      setDrafts(updated);
      localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(updated));
    }
  };

  const handleRenameDraft = (draftId: string, newTitle: string) => {
    const updated = drafts.map((d) => d.id === draftId ? { ...d, title: newTitle } : d);
    setDrafts(updated);
    localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(updated));
  };

  const handleCreateNewDraft = (category: CategoryType | null) => {
    const randomId = `draft-${Date.now()}`;
    const initialResume = category ? CATEGORY_TEMPLATES[category] : EMPTY_RESUME;
    
    const starterDraft: SavedDraft = {
      id: randomId,
      title: category ? `New ${category} Draft` : 'New Empty Resume',
      category: category,
      lastEdited: new Date().toISOString(),
      progress: category ? 80 : 20,
      resume: JSON.parse(JSON.stringify(initialResume))
    };

    const updated = [starterDraft, ...drafts];
    setDrafts(updated);
    localStorage.setItem(DRAFTS_CACHE_KEY, JSON.stringify(updated));
    
    // Auto-launch active editor
    setActiveResume(JSON.parse(JSON.stringify(initialResume)));
    setActiveCategory(category);
    setCurrentSection('builder');
  };

  // Danger zone reset diagnostic
  const handleClearCache = () => {
    localStorage.removeItem(ACTIVE_RESUME_KEY);
    localStorage.removeItem(SETTINGS_CACHE_KEY);
    localStorage.removeItem(CATEGORY_CACHE_KEY);
    localStorage.removeItem(DRAFTS_CACHE_KEY);

    setActiveResume(CATEGORY_TEMPLATES['office']);
    setDrafts(MOCK_DRAFTS);
    setActiveCategory('office');
    setSettings({
      darkMode: false,
      autoSaveEnabled: true,
      autoSaveInterval: 10,
      writingTone: 'Professional',
      atsOptimizationLevel: 'Standard'
    });

    alert('Application settings, caches, and draft guides reloaded to factory standard!');
    setCurrentSection('main-menu');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-sans text-slate-800 dark:text-slate-100 pb-1" id="main-app-container">
      {/* Dynamic Sync state Toast/Banner alert */}
      {syncNotice && (
        <div className="fixed bottom-4 right-4 z-50 bg-slate-900 dark:bg-indigo-950 text-white dark:text-indigo-200 text-xxs font-mono py-2 px-4.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-indigo-500/10 animate-slideUp">
          <ClipboardSignature className="h-3.5 w-3.5 text-emerald-400" />
          <span>{syncNotice}</span>
        </div>
      )}

      {/* Primary Header/Navbar block */}
      <Header
        darkMode={settings.darkMode}
        toggleDarkMode={() => setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        showOnboarding={showOnboarding}
        toggleOnboarding={() => setShowOnboarding(!showOnboarding)}
      />

      {/* Main Container Layer */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:py-8">
        {/* Onboarding Guidance banner (Context-aware based page) */}
        <OnboardingHelp
          section={currentSection}
          isVisible={showOnboarding}
          onClose={() => setShowOnboarding(false)}
        />

        {/* SECTION 0. MAIN DASHBOARD / MENU LANDING */}
        {currentSection === 'main-menu' && (
          <div className="space-y-8 animate-fadeIn" id="dashboard-landing">
            {/* Visual Hero Intro Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-sky-500/10 to-indigo-600/15 dark:from-sky-500/5 dark:to-indigo-600/10 p-6 md:p-8 border border-white/20 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl text-center md:text-left">
                <span className="inline-flex items-center gap-1 text-xxs font-mono uppercase font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full leading-none">
                  <Sparkles className="h-3 w-3 text-amber-505 text-amber-500" />
                  Now upgraded with Smart ATS checks
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                  Build and Optimize Your Resume for High-Value Careers
                </h1>
                <p className="text-xs md:text-sm text-slate-650 dark:text-slate-400 font-sans leading-relaxed">
                  Avoid simple vocabulary slip-ups. Set your experience goals and choose from our step-by-step builders, collapsible full forms, or chat assistant to assemble recruitment-ready profiles.
                </p>
              </div>

              {/* Status checklist metrics bento right */}
              <div className="bg-white/80 dark:bg-slate-850 p-4.5 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800 min-w-[200px] text-center md:text-left space-y-2">
                <span className="text-xxs uppercase tracking-wider font-mono text-slate-400 block font-bold">Cache Profile Status</span>
                <span className="text-lg font-bold text-slate-800 dark:text-slate-200 block">
                  {drafts.length} Local Draft{drafts.length !== 1 ? 's' : ''} Cached
                </span>
                <button
                  onClick={() => handleSelectDraft('active-session-draft')}
                  className="w-full py-1.5 px-3 bg-indigo-50 dark:bg-slate-900 hover:bg-slate-100 text-indigo-700 dark:text-indigo-400 text-xxs font-bold rounded-lg transition"
                >
                  Reload Active Workspace
                </button>
              </div>
            </div>

            {/* Core Bento Card Navigation Elements */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="bento-navigation-grid">
              {/* Build Your Resume Trigger */}
              <button
                onClick={() => setCurrentSection('builder')}
                className="group relative p-6 bg-white dark:bg-slate-850 hover:bg-slate-100/30 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-left hover:border-indigo-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-between cursor-pointer min-h-[180px]"
                id="bento-resume-builder"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-55 bg-indigo-50 group-hover:bg-indigo-100/80 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 mb-4 transition">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 leading-none pb-1.5">
                    Build Your Resume
                  </h3>
                  <p className="text-xxs text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                    Construct structured documents from scratch. Get suggestions customized for high schoolers, grads, and ESL candidates.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xxs font-semibold text-indigo-600 dark:text-indigo-400 font-mono">
                  Launch Constructor Suite &rarr;
                </div>
              </button>

              {/* Resume Optimizer Trigger */}
              <button
                onClick={() => setCurrentSection('optimizer')}
                className="group relative p-6 bg-white dark:bg-slate-850 hover:bg-slate-100/30 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-left hover:border-indigo-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-between cursor-pointer min-h-[180px]"
                id="bento-resume-optimizer"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 group-hover:bg-sky-100/80 dark:bg-slate-800 text-sky-600 dark:text-sky-400 mb-4 transition">
                    <SearchCode className="h-6 w-6" />
                  </div>
                  <h3 className="text-md font-bold text-slate-905 text-slate-900 dark:text-slate-100 leading-none pb-1.5">
                    ATS Optimizer Engine
                  </h3>
                  <p className="text-xxs text-slate-505 text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                    Drag and drop your work description profile alongside advertisements to obtain real-time keyword alignment metrics.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xxs font-semibold text-sky-650 text-indigo-600 dark:text-indigo-400 font-mono">
                  Launch Keyword Scan &rarr;
                </div>
              </button>

              {/* Saved Drafts Track Box */}
              <button
                onClick={() => setCurrentSection('drafts')}
                className="group relative p-6 bg-white dark:bg-slate-850 hover:bg-slate-100/30 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-left hover:border-indigo-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-between cursor-pointer min-h-[180px]"
                id="bento-drafts"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 group-hover:bg-amber-100/80 dark:bg-slate-800 text-amber-600 dark:text-amber-400 mb-4 transition">
                    <ClipboardSignature className="h-6 w-6" />
                  </div>
                  <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 leading-none pb-1.5">
                    Saved Drafts Library
                  </h3>
                  <p className="text-xxs text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                    Duplicate, rename, delete, or load incomplete session tracking. Instantly continue editing previous structures.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xxs font-semibold text-amber-605 text-indigo-650 text-indigo-600 dark:text-indigo-400 font-mono">
                  Review Cached Drafts &rarr;
                </div>
              </button>

              {/* Preferences Settings */}
              <button
                onClick={() => setCurrentSection('settings')}
                className="group relative p-6 bg-white dark:bg-slate-850 hover:bg-slate-100/30 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-left hover:border-indigo-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-between cursor-pointer min-h-[180px]"
                id="bento-settings"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 group-hover:bg-purple-105 group-hover:bg-purple-100 dark:bg-slate-800 text-purple-605 text-purple-600 dark:text-purple-400 mb-4 transition">
                    <Settings className="h-6 w-6" />
                  </div>
                  <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 leading-none pb-1.5">
                    Settings Preferences
                  </h3>
                  <p className="text-xxs text-slate-505 text-slate-500 dark:text-slate-455 leading-relaxed font-sans">
                    Configure high-contrast twilight colors, specify auto-save intervals, or adjust the writing tone criteria.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xxs font-semibold text-purple-650 text-indigo-605 text-indigo-600 dark:text-indigo-400 font-mono">
                  Modify Preferences &rarr;
                </div>
              </button>

              {/* Help & FAQs */}
              <button
                onClick={() => setCurrentSection('help')}
                className="group relative p-6 bg-white dark:bg-slate-850 hover:bg-slate-100/30 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl text-left hover:border-indigo-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-between cursor-pointer min-h-[180px]"
                id="bento-help"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 group-hover:bg-cyan-105 group-hover:bg-cyan-100 dark:bg-slate-800 text-cyan-605 text-cyan-600 dark:text-cyan-400 mb-4 transition">
                    <BadgeHelp className="h-6 w-6" />
                  </div>
                  <h3 className="text-md font-bold text-slate-900 dark:text-slate-100 leading-none pb-1.5">
                    Glossary & FAQ Advice
                  </h3>
                  <p className="text-xxs text-slate-505 text-slate-550 text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                    Browse clean recruiting explanations. Uncover terms like chronological layours or action verbs.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xxs font-semibold text-cyan-650 text-indigo-600 dark:text-indigo-400 font-mono">
                  Read Glossary FAQ &rarr;
                </div>
              </button>
            </div>
          </div>
        )}

        {/* SECTION 1. THE RESUME CONSTRUCTOR/BUILDER PANEL */}
        {currentSection === 'builder' && (
          <ResumeBuilderSection
            onBackToMenu={() => setCurrentSection('main-menu')}
            activeResume={activeResume}
            setActiveResume={setActiveResume}
            userCategory={activeCategory}
            setUserCategory={(cat) => {
              setActiveCategory(cat);
              if (cat) localStorage.setItem(CATEGORY_CACHE_KEY, cat);
            }}
            onSaveDraft={(msg) => handleTriggerAutosave(msg)}
            writingTone={settings.writingTone}
          />
        )}

        {/* SECTION 2. ATS RESUME OPTIMIZER PANEL */}
        {currentSection === 'optimizer' && (
          <OptimizerSection
            onBackToMenu={() => setCurrentSection('main-menu')}
            userCategory={activeCategory}
          />
        )}

        {/* SECTION 3. CACHED DRAFTS OVERVIEW SECTION */}
        {currentSection === 'drafts' && (
          <DraftsSection
            drafts={drafts}
            onSelectDraft={handleSelectDraft}
            onDeleteDraft={handleDeleteDraft}
            onDuplicateDraft={handleDuplicateDraft}
            onRenameDraft={handleRenameDraft}
            onCreateNewDraft={handleCreateNewDraft}
            onBackToMenu={() => setCurrentSection('main-menu')}
          />
        )}

        {/* SECTION 4. SETTINGS PREFERENCES DASHBOARD */}
        {currentSection === 'settings' && (
          <SettingsSection
            settings={settings}
            setSettings={setSettings}
            onBackToMenu={() => setCurrentSection('main-menu')}
            onClearCache={handleClearCache}
          />
        )}

        {/* SECTION 5. DIALOG INFO MODULE FAQ FAQ */}
        {currentSection === 'help' && (
          <HelpSection onBackToMenu={() => setCurrentSection('main-menu')} />
        )}
      </main>

      {/* Consistent footers indicators */}
      <Footer />
    </div>
  );
}
