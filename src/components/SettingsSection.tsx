import React from 'react';
import { AppSettings } from '../types';
import { LayoutGrid, Save, ShieldAlert, Sparkles, Sliders } from 'lucide-react';

interface SettingsSectionProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  onBackToMenu: () => void;
  onClearCache: () => void;
}

export default function SettingsSection({
  settings,
  setSettings,
  onBackToMenu,
  onClearCache
}: SettingsSectionProps) {

  const toggleDarkModeSetting = () => {
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const toggleAutosave = () => {
    setSettings((prev) => ({ ...prev, autoSaveEnabled: !prev.autoSaveEnabled }));
  };

  const handleIntervalChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings((prev) => ({ ...prev, autoSaveInterval: Number(e.target.value) }));
  };

  const handleToneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings((prev) => ({ ...prev, writingTone: e.target.value as any }));
  };

  const handleAtsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings((prev) => ({ ...prev, atsOptimizationLevel: e.target.value as any }));
  };

  return (
    <div className="mx-auto max-w-2xl px-4" id="settings-section-outer">
      {/* Navigation action bar */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-800 transition py-1.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-300"
          id="back-to-menu-settings"
        >
          <LayoutGrid className="h-4 w-4" />
          Back to Menu
        </button>
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
          User Settings Options
        </span>
      </div>

      <div className="bg-white dark:bg-slate-850 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/85 shadow-sm space-y-6">
        <h2 className="text-md font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Sliders className="h-5 w-5 text-indigo-500" />
          Application Settings
        </h2>

        {/* Global Palette Dark Mode */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              High-Contrast Dark Mode
            </label>
            <span className="text-xxs text-slate-500 dark:text-slate-450 font-sans block mt-0.5">
              Easier on the eyes under twilight conditions. Applies to the entire layout.
            </span>
          </div>
          <button
            onClick={toggleDarkModeSetting}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.darkMode ? 'bg-indigo-605 bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.darkMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Local Storage Autosave options */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                Draft Autosave
              </label>
              <span className="text-xxs text-slate-500 dark:text-slate-450 font-sans block mt-0.5">
                Automatically writes state to client storage when content changes.
              </span>
            </div>
            <button
              onClick={toggleAutosave}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                settings.autoSaveEnabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  settings.autoSaveEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {settings.autoSaveEnabled && (
            <div className="flex items-center justify-between pl-4 border-l-2 border-indigo-500/20 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-lg">
              <label className="text-xxs font-semibold text-slate-700 dark:text-slate-350">
                Sync Interval Frequency
              </label>
              <select
                value={settings.autoSaveInterval}
                onChange={handleIntervalChange}
                className="text-xs bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-md px-2 py-1 text-slate-800 dark:text-slate-200 font-medium"
              >
                <option value={5}>Every 5 Seconds</option>
                <option value={10}>Every 10 Seconds</option>
                <option value={30}>Every 30 Seconds</option>
                <option value={60}>Every Minute</option>
              </select>
            </div>
          )}
        </div>

        {/* AI Tone Preferences */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-500" />
              Mock AI Tone Settings
            </label>
            <span className="text-xxs text-slate-500 dark:text-slate-450 font-sans block mt-0.5">
              Determines how suggestions and rewrites will shape bullet outcomes.
            </span>
            <select
              value={settings.writingTone}
              onChange={handleToneChange}
              className="mt-2 w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-800 dark:text-slate-200 font-medium"
            >
              <option value="Professional">Professional & Polished</option>
              <option value="Friendly">Friendly & Enthusiastic (ESL support)</option>
              <option value="Confident">Confident & Achievement-driven</option>
              <option value="Direct">Direct & Concise (One-Liner Focus)</option>
              <option value="Detailed">Detailed & Quantitative</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              ATS Optimization Level
            </label>
            <span className="text-xxs text-slate-500 dark:text-slate-450 font-sans block mt-0.5">
              Aggressiveness in swapping passive words into exact target keywords.
            </span>
            <select
              value={settings.atsOptimizationLevel}
              onChange={handleAtsChange}
              className="mt-2 w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-800 dark:text-slate-200 font-medium"
            >
              <option value="Standard">Standard (Keep layout natural)</option>
              <option value="Aggressive">Aggressive (Replace heavily with matches)</option>
              <option value="Tailored">Tailored (Align key industry skills)</option>
            </select>
          </div>
        </div>

        {/* Danger zone local clear */}
        <div className="border-t border-rose-100 dark:border-rose-950/40 pt-5 space-y-2">
          <label className="block text-xs font-bold text-rose-700 dark:text-rose-450 flex items-center gap-1">
            <ShieldAlert className="h-3.5 w-3.5" />
            Troubleshooting & Diagnostic Cache
          </label>
          <p className="text-xxs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
            If you want to reload default drafts or clean up stored resume configurations, you can clear the cache now.
          </p>
          <button
            onClick={onClearCache}
            className="px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-350 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/25 dark:hover:bg-rose-900/30 border border-rose-200/50 dark:border-rose-900/50 rounded-lg transition"
          >
            Reset Application Cache & Reload Default Drafts
          </button>
        </div>
      </div>
    </div>
  );
}
