import { SavedDraft, CategoryType } from '../types';
import { LayoutGrid, Calendar, Trash2, Copy, FileEdit, MoreVertical, PlusCircle, CheckCircle } from 'lucide-react';
import React, { useState } from 'react';
import { CATEGORIES } from '../data/mockData';

interface DraftsSectionProps {
  drafts: SavedDraft[];
  onSelectDraft: (draftId: string) => void;
  onDeleteDraft: (draftId: string) => void;
  onDuplicateDraft: (draftId: string) => void;
  onRenameDraft: (draftId: string, newTitle: string) => void;
  onCreateNewDraft: (category: CategoryType | null) => void;
  onBackToMenu: () => void;
}

export default function DraftsSection({
  drafts,
  onSelectDraft,
  onDeleteDraft,
  onDuplicateDraft,
  onRenameDraft,
  onCreateNewDraft,
  onBackToMenu
}: DraftsSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState('');
  const [showStarterMenu, setShowStarterMenu] = useState(false);

  const handleStartRename = (draft: SavedDraft) => {
    setEditingId(draft.id);
    setTempTitle(draft.title);
  };

  const handleSaveRename = (id: string) => {
    if (tempTitle.trim()) {
      onRenameDraft(id, tempTitle.trim());
    }
    setEditingId(null);
  };

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4" id="drafts-section-outer">
      {/* Navigation section bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToMenu}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-800 transition py-1.5 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-300"
          id="back-to-menu-drafts"
        >
          <LayoutGrid className="h-4 w-4" />
          Back to Menu
        </button>

        <div className="relative">
          <button
            onClick={() => setShowStarterMenu(!showStarterMenu)}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-500/10 cursor-pointer transition"
            id="create-new-draft-btn"
          >
            <PlusCircle className="h-4 w-4" />
            Create Blank / Template Draft
          </button>

          {showStarterMenu && (
            <div className="absolute right-0 mt-2 z-50 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-3 space-y-2">
              <span className="block text-xxs font-bold text-slate-400 dark:text-slate-505 uppercase tracking-wider mb-1">
                Choose Starter Profile
              </span>
              <button
                onClick={() => {
                  onCreateNewDraft(null);
                  setShowStarterMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-slate-900/40 hover:bg-indigo-100 transition"
              >
                + Empty Resume Mock
              </button>
              <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onCreateNewDraft(cat.id);
                    setShowStarterMenu(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition font-sans"
                >
                  {cat.label} Template
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grid of existing Saved Drafts */}
      {drafts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-850 border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No active drafts found. Create a new template or import one inside the builder.
          </p>
          <button
            onClick={() => onCreateNewDraft('college')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Load Sample College Grad Draft
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drafts.map((draft) => {
            const catInfo = CATEGORIES.find((c) => c.id === draft.category);
            return (
              <div
                key={draft.id}
                className="group relative bg-white dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 hover:border-indigo-500/40 hover:shadow-md transition duration-300 flex flex-col justify-between"
                id={`draft-card-${draft.id}`}
              >
                <div>
                  {/* Title & Editable Heading */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    {editingId === draft.id ? (
                      <div className="flex items-center gap-1.5 w-full">
                        <input
                          type="text"
                          value={tempTitle}
                          onChange={(e) => setTempTitle(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(draft.id)}
                          className="text-sm font-bold bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded border border-indigo-500/30 focus:outline-none text-slate-900 dark:text-slate-100 w-full"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveRename(draft.id)}
                          className="p-1 text-green-600 bg-green-50 dark:bg-green-950/20 rounded cursor-pointer"
                        >
                          ✓
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-455 transition">
                          {draft.title}
                        </h3>
                        <button
                          onClick={() => handleStartRename(draft)}
                          className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer text-xxs block font-mono border border-slate-240 px-1 py-0.2 rounded"
                          title="Rename Draft"
                        >
                          edit
                        </button>
                      </div>
                    )}

                    <span className="text-xxs font-sans bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full capitalize">
                      {catInfo?.label || 'General Draft'}
                    </span>
                  </div>

                  {/* Summary meta stats */}
                  <div className="flex items-center gap-2 text-xxs text-slate-450 dark:text-slate-500 font-mono mb-4">
                    <Calendar className="h-3 w-3" />
                    <span>Edited: {formatDate(draft.lastEdited)}</span>
                  </div>

                  {/* Drag rating / Strength progress bar */}
                  <div className="space-y-1 mb-5">
                    <div className="flex items-center justify-between text-xxs font-mono font-bold">
                      <span className="text-slate-400">Completeness Profile</span>
                      <span className="text-indigo-605 text-indigo-600 dark:text-indigo-400">{draft.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-505 to-indigo-600 rounded-full transition-all duration-550"
                        style={{ width: `${draft.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Operations footer */}
                <div className="flex items-center gap-2 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <button
                    onClick={() => onSelectDraft(draft.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-slate-900/60 dark:hover:bg-slate-805 dark:text-indigo-300 transition"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    Resume Session
                  </button>

                  <button
                    onClick={() => onDuplicateDraft(draft.id)}
                    className="p-1.5 rounded-lg text-slate-450 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    title="Duplicate Draft"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteDraft(draft.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition cursor-pointer"
                    title="Delete Draft"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
