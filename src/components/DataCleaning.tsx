/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Sliders, Filter, Sparkles, CheckCircle, RefreshCw, Layers, CheckSquare, Trash2, ShieldCheck } from 'lucide-react';
import { Dataset } from '../types';

interface DataCleaningProps {
  dataset: Dataset;
  onUpdateDatasetRowsCount: (updatedRowsCount: number) => void;
}

export default function DataCleaning({ dataset, onUpdateDatasetRowsCount }: DataCleaningProps) {
  const [cleanActions, setCleanActions] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');
  const initialRowsCount = useRef(dataset.rowsCount);

  const runAction = (id: string, label: string) => {
    if (cleanActions.includes(id)) return;

    setSuccessMsg(`Succesfully applied: ${label}`);
    setCleanActions([...cleanActions, id]);

    // Simulate database cleaning calculations dynamically updating dataset rows counts
    if (id === 'drop-na') {
      const reduction = Math.max(10, dataset.rowsCount - Math.round(dataset.rowsCount * 0.05));
      onUpdateDatasetRowsCount(reduction);
    } else if (id === 'filter-out') {
      const reduction = Math.round(dataset.rowsCount * 0.98);
      onUpdateDatasetRowsCount(reduction);
    }

    setTimeout(() => {
      setSuccessMsg('');
    }, 2000);
  };

  const handleResetFilters = () => {
    setCleanActions([]);
    onUpdateDatasetRowsCount(initialRowsCount.current);
  };

  return (
    <div id="data-cleaning-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Banner header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Data Cleaning Lab</h1>
            <p className="text-xs text-slate-505 font-sans mt-0.5">
              Execute low-code Pandas schema clean action lists. Drop null values, cast type parameters, and prune outliers.
            </p>
          </div>
          <button
            id="clean-reset-all"
            onClick={handleResetFilters}
            className="text-[10px] bg-slate-200 hover:bg-slate-350 text-slate-700 font-mono px-3 py-1.5 rounded transition-colors"
          >
            Reset Cleaning steps
          </button>
        </div>

        {/* Action reports alerts */}
        {successMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-250 text-xs rounded font-sans flex items-center justify-between">
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Cleaning action cards list (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block mb-1">Low-code operational cleaning deck</span>

            <div className="space-y-3.5">
              {[
                {
                  id: 'drop-na',
                  title: 'Drop rows containing NaN or empty elements',
                  desc: 'Iterates across columns profiles to isolate records with null dimensions or missing ratings.',
                  code: 'df.dropna(inplace=True)'
                },
                {
                  id: 'cast-types',
                  title: 'Auto-Cast categorical entries to categories',
                  desc: 'Detects repetitive string dimensions and maps them into categorical type buffers.',
                  code: "df['region'] = df['region'].astype('category')"
                },
                {
                  id: 'filter-out',
                  title: 'Prune transaction bounds (Outliers standard)',
                  desc: 'Filters index rows peaking over 3 standard deviations outside normal distribution volumes.',
                  code: 'df = df[df["sales"] < df["sales"].quantile(0.99)]'
                }
              ].map((act) => {
                const applied = cleanActions.includes(act.id);
                return (
                  <div key={act.id} className="bg-white p-5 border border-slate-200 rounded shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-start hover:border-slate-350 transition-colors">
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-xs font-semibold text-slate-900 font-sans">
                        {act.title}
                      </h3>
                      <p className="text-[10px] text-slate-505 leading-relaxed font-sans max-w-lg">
                        {act.desc}
                      </p>
                      <pre className="text-[10px] font-mono text-slate-500 bg-slate-50 p-2 border border-slate-100/60 rounded overflow-x-auto w-full">
                        {act.code}
                      </pre>
                    </div>

                    <button
                      id={`run-clean-btn-${act.id}`}
                      onClick={() => runAction(act.id, act.title)}
                      disabled={applied}
                      className={`px-3 py-1.5 font-mono text-[10px] rounded border transition-colors shrink-0 ${applied
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold'
                          : 'bg-slate-905 border-slate-900 text-white hover:bg-slate-800'
                        }`}
                    >
                      {applied ? '✓ APPLIED' : 'RUN STEP'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: active steps dashboard log (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* 1. Step checklist execution */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">Execution Pipeline Log</span>

              <div className="space-y-2.5 font-sans text-xs">
                {cleanActions.length === 0 ? (
                  <div className="py-6 text-center text-slate-400 font-sans text-xs">
                    No data cleaning operations executed yet. Initial dataset unmodified.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {cleanActions.map((actId, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-slate-700">
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-mono text-[10px] truncate">{actId.toUpperCase()} check finalized • SUCCESS</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 2. Row diagnostics */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-3.5 text-xs text-slate-600 font-sans">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-800" />
                <span className="font-semibold text-slate-900">Pipeline compliance check</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Applying cleaner metrics optimizes graph compiling speeds and prevents null plotting exceptions in external Plotly servers. Active dataset contains: <strong className="text-slate-900">{dataset.rowsCount.toLocaleString()} index rows</strong>.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
