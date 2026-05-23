/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Upload,
  Save,
  Undo2,
  Redo2,
  Moon,
  Sun,
  Search,
  Users2,
  ArrowUpRight,
  Database,
  FileCode,
  CheckCircle2,
  Laptop
} from 'lucide-react';

interface ToolbarProps {
  onUploadClick: () => void;
  onSaveClick: () => void;
  themeMode: 'light' | 'dark' | 'system';
  onChangeThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  isDarkMode: boolean;
  onCommandClick: () => void;
  workspaceName: string;
}

export default function Toolbar({
  onUploadClick,
  onSaveClick,
  themeMode,
  onChangeThemeMode,
  isDarkMode,
  onCommandClick,
  workspaceName
}: ToolbarProps) {
  const [saveNotify, setSaveNotify] = useState(false);
  const [canUndo, setCanUndo] = useState(true);
  const [canRedo, setCanRedo] = useState(false);

  const handleSave = () => {
    onSaveClick();
    setSaveNotify(true);
    setTimeout(() => setSaveNotify(false), 2000);
  };

  const triggerUndo = () => {
    if (canUndo) {
      setCanUndo(false);
      setCanRedo(true);
    }
  };

  const triggerRedo = () => {
    if (canRedo) {
      setCanRedo(false);
      setCanUndo(true);
    }
  };

  return (
    <header id="toolbar-root" className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 select-none">
      {/* Search block & Location */}
      <div className="flex items-center gap-4 w-1/3">
        <button
          id="toolbar-search-input-btn"
          onClick={onCommandClick}
          className="w-full flex items-center gap-2.5 px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 rounded text-xs text-left font-mono hover:bg-slate-100/80 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">Search commands, tables...</span>
          <span className="ml-auto text-[9px] bg-white border border-slate-200 px-1 py-0.5 rounded text-slate-400 font-mono">
            ⌘K
          </span>
        </button>
      </div>

      {/* Center Actions Block (Upload dataset, Save Project, Export triggers, Undo/Redo) */}
      <div className="flex items-center gap-2">
        <button
          id="toolbar-upload-btn"
          onClick={onUploadClick}
          className="px-3 py-1.5 bg-slate-900 border border-slate-900 text-white rounded font-sans font-medium text-xs flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-sm"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Dataset</span>
        </button>

        <button
          id="toolbar-save-btn"
          onClick={handleSave}
          className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded font-sans font-medium text-xs flex items-center gap-2 transition-colors relative"
        >
          {saveNotify ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
              <span className="text-emerald-700">Project Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5 text-slate-500" />
              <span>Save Version</span>
            </>
          )}
        </button>

        <div className="h-4 w-px bg-slate-250 mx-1" />

        {/* Undo / Redo */}
        <button
          id="toolbar-undo-btn"
          onClick={triggerUndo}
          disabled={!canUndo}
          className={`p-1.5 rounded transition-colors ${canUndo ? 'text-slate-650 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-300 pointer-events-none'
            }`}
          title="Undo modification"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>

        <button
          id="toolbar-redo-btn"
          onClick={triggerRedo}
          disabled={!canRedo}
          className={`p-1.5 rounded transition-colors ${canRedo ? 'text-slate-650 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-300 pointer-events-none'
            }`}
          title="Redo modification"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right Hand: Collaboration state & Theme toggler */}
      <div className="flex items-center gap-4">
        {/* Collaboration pool indicators (No emojis) */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-100 font-sans">
          <Users2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <div className="flex -space-x-1.5 overflow-hidden">
            <span
              className="w-4 h-4 rounded-full bg-slate-600 text-[8px] border border-white flex items-center justify-center font-mono font-bold text-white shadow-sm"
              title="Alex Rivera"
            >
              AR
            </span>
            <span
              className="w-4 h-4 rounded-full bg-slate-500 text-[8px] border border-white flex items-center justify-center font-mono font-bold text-white shadow-sm"
              title="Morgan Tyler"
            >
              MT
            </span>
            <span
              className="w-4 h-4 rounded-full bg-slate-400 text-[8px] border border-white flex items-center justify-center font-mono font-bold text-white shadow-sm"
              title="Taylor Vance"
            >
              TV
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 font-medium">
            3 ACTIVE
          </span>
        </div>

        {/* Segmented Theme Picker */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 select-none">
          <button
            id="theme-light-btn"
            onClick={() => onChangeThemeMode('light')}
            className={`p-1.5 rounded-md transition-all duration-150 flex items-center gap-1 text-[10px] font-medium font-sans ${themeMode === 'light'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            title="Switch to Light Mode"
          >
            <Sun className="w-3 h-3" />
            <span className="hidden md:inline">Light</span>
          </button>

          <button
            id="theme-dark-btn"
            onClick={() => onChangeThemeMode('dark')}
            className={`p-1.5 rounded-md transition-all duration-150 flex items-center gap-1 text-[10px] font-medium font-sans ${themeMode === 'dark'
              ? 'bg-slate-900 border border-slate-700/60 text-amber-400 shadow-md'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            title="Switch to Dark Mode"
          >
            <Moon className="w-3 h-3" />
            <span className="hidden md:inline">Dark</span>
          </button>

          <button
            id="theme-system-btn"
            onClick={() => onChangeThemeMode('system')}
            className={`p-1.5 rounded-md transition-all duration-150 flex items-center gap-1 text-[10px] font-medium font-sans ${themeMode === 'system'
              ? 'bg-slate-200 dark:bg-slate-700/80 text-slate-850 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            title="Sync with System Theme"
          >
            <Laptop className="w-3 h-3" />
            <span className="hidden md:inline">System</span>
          </button>
        </div>

        {/* Engine Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full font-mono text-[9px] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.4)] animate-pulse" />
          <span className="font-semibold tracking-tighter uppercase">Cloud Synced</span>
        </div>
      </div>
    </header>
  );
}
