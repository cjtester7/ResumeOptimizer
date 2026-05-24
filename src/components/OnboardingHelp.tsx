import { Sparkles, X, Info } from 'lucide-react';

interface OnboardingHelpProps {
  section: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function OnboardingHelp({ section, isVisible, onClose }: OnboardingHelpProps) {
  if (!isVisible) return null;

  const getTipsContent = () => {
    switch (section) {
      case 'main-menu':
        return {
          title: 'Quick Setup Checklist',
          tips: [
            'Pick Build Your Resume to create or edit a resume from simple categories tailored for students, ESL professionals, and career changers.',
            'Choose ATS Optimizer to upload your draft and matching job description to evaluate ATS fit score.',
            'Visit Settings to adjust the mock AI Tone (Professional, Friendly) or toggle High-Contrast Dark Mode.'
          ]
        };
      case 'builder':
        return {
          title: 'Resume Builder Quicktips',
          tips: [
            'Selecting a persona (e.g., ESL profile, Career Changer) customized suggestions to avoid grammar slip-ups or transfer passive terms.',
            'Step-by-Step Builder behaves like TurboTax, guiding you with immediate help below questions.',
            'Chat with AI lets you build a resume through natural questions. Send replies and watch the resume state auto-fill.'
          ]
        };
      case 'optimizer':
        return {
          title: 'ATS Optimizer Quicktips',
          tips: [
            'Paste your work history or use our drag-and-drop text reader in the Left Panel.',
            'Copy-paste the official Job Description in the Right Panel.',
            'Click "Am I a Good Fit" to analyze missing keywords, match percentages, and structural gaps immediately.'
          ]
        };
      case 'drafts':
        return {
          title: 'Draft Management',
          tips: [
            'Resume Optimizer auto-saves drafts locally as you write or tweak information.',
            'You can duplicate an existing template to try out different resume configurations.',
            'Deleting drafts cannot be undone, so use caution!'
          ]
        };
      default:
        return {
          title: 'Guide Dashboard',
          tips: [
            'Click "Back to Menu" at the top-left of any working screen to safely return to the main dashboard.',
            'Use the Dark Mode button in the header if you prefer a twilight high-contrast palette.'
          ]
        };
    }
  };

  const content = getTipsContent();

  return (
    <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl mb-6 shadow-sm flex items-start gap-3 transition">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-400">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
          {content.title}
          <span className="text-xxs font-normal bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 rounded">
            Onboarding Mode
          </span>
        </h4>
        <ul className="mt-2 space-y-1.5 text-xs text-amber-800 dark:text-amber-400/95 font-sans list-disc list-inside">
          {content.tips.map((tip, idx) => (
            <li key={idx} className="leading-relaxed">
              {tip}
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={onClose}
        className="text-amber-650 hover:text-amber-950 dark:text-amber-400 dark:hover:text-amber-100 p-0.5"
        title="Hide helpful tips"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
