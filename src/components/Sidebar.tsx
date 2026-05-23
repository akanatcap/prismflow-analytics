/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Home,
  Database,
  LineChart,
  Grid,
  Sparkles,
  Wand2,
  Share2,
  Cpu,
  Layers,
  Settings,
  X,
  Plus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export type ActiveTab =
  | 'home'
  | 'datasets'
  | 'visualizations'
  | 'dashboard'
  | 'templates'
  | 'cleaning'
  | 'export'
  | 'python'
  | 'integrations'
  | 'settings';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  workspaceName: string;
  onExitWorkspace: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  activeTab,
  onSelectTab,
  workspaceName,
  onExitWorkspace,
  isCollapsed,
  onToggleCollapse
}: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Home Workspace', icon: <Home className="w-4 h-4" /> },
    { id: 'datasets', label: 'Ingested Datasets', icon: <Database className="w-4 h-4" /> },
    { id: 'visualizations', label: 'Visualisation Builder', icon: <LineChart className="w-4 h-4" /> },
    { id: 'dashboard', label: 'Dashboard Constructor', icon: <Grid className="w-4 h-4" /> },
    { id: 'templates', label: 'Template Marketplace', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'cleaning', label: 'Data Cleaning Lab', icon: <Wand2 className="w-4 h-4" /> },
    { id: 'export', label: 'Export Code Center', icon: <Share2 className="w-4 h-4" /> },
    { id: 'python', label: 'Python Engine Module', icon: <Cpu className="w-4 h-4" /> },
    { id: 'integrations', label: 'External Integrations', icon: <Layers className="w-4 h-4" /> },
    { id: 'settings', label: 'Platform Settings', icon: <Settings className="w-4 h-4" /> }
  ] as const;

  return (
    <aside id="sidebar-root" className={`${isCollapsed ? 'w-20' : 'w-64'} bg-slate-905 text-slate-400 border-r border-slate-800 flex flex-col justify-between shrink-0 h-screen select-none transition-all duration-300 relative group`}>
      <div className="flex flex-col overflow-y-auto overflow-x-hidden">

        {/* Collapse Toggle Button */}
        <button
          id="sidebar-toggle"
          onClick={onToggleCollapse}
          className="absolute -right-3 top-20 bg-slate-800 border border-slate-700 text-slate-400 p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 hover:text-white"
        >
          {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        {/* Workspace Brand Header */}
        <div className={`p-4 border-b border-slate-800 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center font-mono font-bold text-sm shadow-md shrink-0">
              P
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <span className="font-sans font-semibold text-xs text-white block truncate leading-tight">
                  {workspaceName}
                </span>
                <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-wider">
                  Operational Workspace
                </span>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              onClick={onExitWorkspace}
              className="text-slate-500 hover:text-white transition-colors"
              title="Exit Project"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Action Panel: Launch command palette */}
        <div className="p-3">
          <button
            id="sidebar-cmd-palette-trigger"
            onClick={() => {
              const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true });
              document.dispatchEvent(event);
            }}
            className={`w-full bg-slate-800/50 hover:bg-slate-800 text-left text-slate-300 rounded border border-slate-750 font-mono text-[10px] flex items-center transition-colors shadow-sm ${isCollapsed ? 'p-2.5 justify-center' : 'px-3 py-1.5 justify-between'}`}
          >
            {isCollapsed ? <Plus className="w-3.5 h-3.5" /> : (
              <>
                <span>Run commands (Ctrl+K)</span>
                <span className="text-slate-500 text-[9px] bg-slate-900/50 px-1 py-0.5 rounded border border-slate-750">⌘K</span>
              </>
            )}
          </button>
        </div>

        {/* Navigation block */}
        <nav className="px-3 py-3 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-link-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                title={isCollapsed ? item.label : ''}
                className={`w-full flex items-center gap-3 rounded transition-all group ${isCollapsed ? 'p-2 justify-center' : 'px-3 py-2 text-xs font-sans font-medium'} ${isActive
                  ? 'bg-slate-800 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                  }`}
              >
                <div className={`${isCollapsed ? 'w-5 h-5 flex items-center justify-center' : ''} ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
                  {item.icon}
                </div>
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status (Simplified) */}
      <div className={`p-4 border-t border-slate-800 bg-slate-950/40 transition-all ${isCollapsed ? 'flex justify-center items-center' : ''}`}>
        {isCollapsed ? (
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
        ) : (
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 w-full uppercase tracking-tighter">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-sm animate-pulse" />
              Engine Online
            </span>
            <span className="opacity-60">v1.2.0-stable</span>
          </div>
        )}
      </div>
    </aside>
  );
}
