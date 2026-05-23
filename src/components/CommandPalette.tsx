/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Terminal, Sliders, Database, LayoutGrid, X, Key } from 'lucide-react';
import { ActiveTab } from './Sidebar';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: ActiveTab) => void;
  onSelectDatasetByName: (name: string) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onSelectDatasetByName
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  // Handle key listeners to trigger Ctrl+K to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    { name: 'Navigate: Ingested Datasets Manager', shortcut: 'G + D', tab: 'datasets' as ActiveTab, category: 'Navigation Panels' },
    { name: 'Navigate: Visualisation Chart builder', shortcut: 'G + V', tab: 'visualizations' as ActiveTab, category: 'Navigation Panels' },
    { name: 'Navigate: Layout grids editor', shortcut: 'G + B', tab: 'dashboard' as ActiveTab, category: 'Navigation Panels' },
    { name: 'Navigate: Preconfigured templates marketplace', shortcut: 'G + T', tab: 'templates' as ActiveTab, category: 'Navigation Panels' },
    { name: 'Navigate: Virtual environment status & logs', shortcut: 'G + P', tab: 'python' as ActiveTab, category: 'Navigation Panels' },
    { name: 'Navigate: Integrations toggler panel', shortcut: 'G + I', tab: 'integrations' as ActiveTab, category: 'Navigation Panels' },
    
    // Commands
    { name: 'Command: Switch Active CSV to ecom-sales-1', action: () => onSelectDatasetByName('ecommerce_sales_2026.csv'), category: 'Ingestion Actions' },
    { name: 'Command: Switch Active Parquet to telemetry-2', action: () => onSelectDatasetByName('server_telemetry_metrics.parquet'), category: 'Ingestion Actions' }
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) || cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-slate-905/40 backdrop-blur-xs z-50 flex items-start justify-center pt-24 px-4 font-sans select-none">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white rounded border border-slate-200 shadow-2xl overflow-hidden"
      >
        {/* Input box */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            id="cmd-palette-search"
            autoFocus
            placeholder="Type code commands, datasets, or panel paths (e.g. Ingest, Viz)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-xs font-sans text-slate-800 focus:outline-none placeholder-slate-405"
          />
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-900 border border-slate-150 p-1 rounded"
          >
            <X className="w-3 h-3" />
          </button>
        </div>

        {/* Command list view */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-2">
          {filteredCommands.length > 0 ? (
            <div>
              {/* Grouping */}
              {['Navigation Panels', 'Ingestion Actions'].map((category) => {
                const subCmds = filteredCommands.filter(c => c.category === category);
                if (subCmds.length === 0) return null;

                return (
                  <div key={category} className="space-y-1 py-1.5">
                    <span className="text-[9px] font-mono uppercase text-slate-405 font-bold px-3">
                      {category}
                    </span>
                    
                    {subCmds.map((cmd, idx) => (
                      <button
                        key={idx}
                        id={`cmd-palette-item-${cmd.name.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => {
                          if (cmd.tab) {
                            onNavigate(cmd.tab);
                          } else if (cmd.action) {
                            cmd.action();
                          }
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2 rounded text-xs font-sans hover:bg-slate-50 flex items-center justify-between group transition-colors"
                      >
                        <span className="text-slate-705 group-hover:text-slate-900 font-medium">
                          {cmd.name}
                        </span>
                        {cmd.shortcut && (
                          <span className="text-[9px] font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-150">
                            {cmd.shortcut}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-500 font-sans">
              No matching commands or database profiles found under query: "{query}"
            </div>
          )}
        </div>

        {/* Console info footer */}
        <div className="h-9 bg-slate-50 border-t border-slate-200 px-4 flex items-center justify-between text-[9px] text-slate-405 font-mono">
          <span>Esc index triggers close • Quick shortcut commands map indexable</span>
          <span>DATUM REPL v1.8</span>
        </div>
      </motion.div>
    </div>
  );
}
