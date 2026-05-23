/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Server, Lock, Play, Circle, Terminal, Info, ToggleLeft, CheckSquare, Square } from 'lucide-react';
import { IntegrationsState } from '../types';

interface PythonEngineProps {
  integrations: IntegrationsState;
  onToggleIntegration: (key: keyof IntegrationsState) => void;
}

export default function PythonEngine({ integrations, onToggleIntegration }: PythonEngineProps) {
  const [engineSelector, setEngineSelector] = useState<'pyodide' | 'remote'>('pyodide');
  const [logs, setLogs] = useState<string[]>([
    'Initializing local Pyodide interpreter module...',
    'Loading scientific dependencies packages...',
    'Package loaded: pandas v2.2.0 • successfully cached',
    'Package loaded: numpy v1.26.0 • successfully cached',
    'Virtual execution environment established. System status OK.'
  ]);

  const runSampleCommand = () => {
    const nextLogs = [
      ...logs,
      `>>> import pandas as pd; df = pd.DataFrame({'sales': [731, 14, 957]})`,
      `>>> df.describe()`,
      `count      3.000000`,
      `mean     567.333333`,
      `std      495.278036`,
      `min       14.000552 | 50%  731.000000 | max  957.000000`
    ];
    setLogs(nextLogs);
  };

  return (
    <div id="python-engine-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Python Analytics Engine</h1>
            <p className="text-xs text-slate-505 font-sans mt-0.5">
              Manage virtual library modules, interpreter runtimes, memory-quota mappings, and console logs.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-slate-200 text-slate-700 px-2 py-1 rounded">
            RUNTIME STATUS: SHUNT-OK
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Runtime selectors & packages toggles */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. Runtime Selection */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">Interpreter Engine Selection</span>
              
              <div className="space-y-3">
                <button
                  id="engine-pyodide"
                  onClick={() => setEngineSelector('pyodide')}
                  className={`w-full text-left p-3.5 rounded border text-xs transition-colors flex items-start gap-3 ${
                    engineSelector === 'pyodide' ? 'border-slate-900 bg-slate-50/40 ring-1 ring-slate-900' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <Cpu className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-slate-905">Webassembly local Pyodide</span>
                    <span className="block text-[10px] text-slate-500 font-sans mt-1">
                      Execute analytical transformations locally inside the browser memory stack. Faster cold-start times.
                    </span>
                  </div>
                </button>

                <button
                  id="engine-remote"
                  onClick={() => setEngineSelector('remote')}
                  className={`w-full text-left p-3.5 rounded border text-xs transition-colors flex items-start gap-3 ${
                    engineSelector === 'remote' ? 'border-slate-900 bg-slate-50/40 ring-1 ring-slate-900' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <Server className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-slate-905">Remote Dedicated Docker cluster</span>
                    <span className="block text-[10px] text-slate-505 font-sans mt-1">
                      Mount high performance enterprise servers for heavy matrix scaling. Under regulated VPC constraints.
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Scientific packages state toggle list */}
            <div className="bg-white p-5 border border-slate-200 rounded shadow-sm space-y-3">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block mb-2">Scientific libraries</span>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(Object.keys(integrations) as Array<keyof IntegrationsState>).map((key) => {
                  const val = integrations[key];
                  return (
                    <button
                      key={key}
                      id={`lib-toggle-${key}`}
                      onClick={() => onToggleIntegration(key)}
                      className={`p-2.5 rounded border text-left flex items-center justify-between transition-colors ${
                        val ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="font-mono font-medium lowercase text-[11px]">
                        {key.replace(/([A-Z])/g, '_$1').toLowerCase()}
                      </span>
                      {val ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5 text-slate-350" />}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Hand virtual console outputs */}
          <div className="lg:col-span-7 bg-slate-900 text-slate-300 rounded border border-slate-800 p-5 flex flex-col justify-between min-h-[400px]">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono text-xs text-white">Interactive Python REPL console</span>
                </div>
                <button
                  id="repl-run-command"
                  onClick={runSampleCommand}
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-705 border border-slate-700 text-slate-300 rounded font-mono text-[10px] flex items-center gap-1 transition-colors"
                >
                  <Play className="w-2.5 h-2.5" /> Run calculation
                </button>
              </div>

              {/* Console log loops */}
              <div className="font-mono text-[10px] uppercase leading-relaxed space-y-2 max-h-72 overflow-y-auto text-slate-400">
                {logs.map((log, idx) => {
                  const isCmd = log.startsWith('>>>');
                  const isSuccess = log.includes('OK') || log.includes('successfully');
                  const textColor = isCmd ? 'text-emerald-400' : isSuccess ? 'text-sky-400' : 'text-slate-350';
                  return (
                    <div key={idx} className={textColor}>
                      {log}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 font-mono text-[9px] text-slate-600 flex justify-between items-center">
              <span>SYSTEM: pyodide-virtualenv-3.11</span>
              <span>MEMORY QUOTA: 142 MB / 512 MB</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
