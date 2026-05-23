/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Home,
  Database,
  LineChart,
  Grid as GridIcon,
  Sparkles,
  Wand2,
  Share2,
  Cpu,
  Layers,
  Settings,
  Lock,
  Compass,
  Briefcase,
  Layers3,
  Calendar,
  FolderSync,
  UserCheck,
  Check,
  ChevronRight,
  User,
  GitCommit,
  Laptop
} from 'lucide-react';

import { Dataset, ChartConfig, Dashboard, Comment, IntegrationsState, ChartType } from './types';
import { mockDatasets, prebuiltCharts, mockDashboards } from './data';

import LandingPage from './components/LandingPage';
import AuthScreens, { AuthMode } from './components/AuthScreens';
import Sidebar, { ActiveTab } from './components/Sidebar';
import Toolbar from './components/Toolbar';
import DatasetUpload from './components/DatasetUpload';
import VizBuilder from './components/VizBuilder';
import DashboardBuilder from './components/DashboardBuilder';
import PythonEngine from './components/PythonEngine';
import TemplatesMarket from './components/TemplatesMarket';
import Collaboration from './components/Collaboration';
import ExportCenter from './components/ExportCenter';
import CommandPalette from './components/CommandPalette';
import DataCleaning from './components/DataCleaning';
import { api } from './api';

export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'app'>('landing');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [workspaceName, setWorkspaceName] = useState('Operations Analytics Sandbox');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Datasets global state
  const [datasetsState, setDatasetsState] = useState<Dataset[]>(mockDatasets);
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>('ecom-sales-1');

  // Charts global state
  const [chartsState, setChartsState] = useState<ChartConfig[]>(prebuiltCharts);
  const [selectedChartId, setSelectedChartId] = useState<string>('chart-ecom-1');

  // Dashboards global state
  const [dashboardsState, setDashboardsState] = useState<Dashboard[]>(mockDashboards);
  const [selectedDashboardId, setSelectedDashboardId] = useState<string>('dash-sales-summary');

  // Integrations state
  const [integrationsState, setIntegrationsState] = useState<IntegrationsState>({
    pandas: true,
    numpy: true,
    plotly: true,
    matplotlib: false,
    seaborn: false,
    scikitLearn: false,
    streamlit: true,
    dash: false,
    shiny: false
  });

  // Collaboration comments global state
  const [commentsState, setCommentsState] = useState<Comment[]>([
    { id: 'comm-1', user: 'Morgan Tyler (Analyst)', text: 'Can we adjust the sunset palettes mapped on Country enrollment totals? The orange metrics feel too high-intensity.', timestamp: '17:01' },
    { id: 'comm-2', user: 'Taylor Vance (Director)', text: 'Confirmed. Align satisfaction records under category segments directly inside standard layouts.', timestamp: '17:15' }
  ]);

  // Global settings local states
  const [analystName, setAnalystName] = useState('Alex Rivera');
  const [apiKeyToken, setApiKeyToken] = useState('dtm_live_9e4964cef3a3fp...');
  const [ssoActive, setSsoActive] = useState(true);

  // Command palette state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Tri-state Theme Selection (Light, Dark, System)
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>(() => {
    const saved = localStorage.getItem('app-theme-preference');
    return (saved as 'light' | 'dark' | 'system') || 'system';
  });

  const [systemIsDark, setSystemIsDark] = useState(false);

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemIsDark(media.matches);
    const listener = (e: MediaQueryListEvent) => setSystemIsDark(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const isDarkMode = themeMode === 'system' ? systemIsDark : themeMode === 'dark';

  React.useEffect(() => {
    localStorage.setItem('app-theme-preference', themeMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode, isDarkMode]);

  // Keyboard shortcut listener for Command Palette (Ctrl+K or ⌘K)
  React.useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // Fetch initial data from API
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const [ds, charts, dashes, comms] = await Promise.all([
          api.getDatasets(),
          api.getCharts(),
          api.getDashboards(),
          api.getComments()
        ]);

        // Only overwrite if we actually have data from the API
        // This prevents wiping out the beautiful mock data on the very first run
        if (ds && ds.length > 0) {
          setDatasetsState(ds);
          setSelectedDatasetId(ds[0].id);
        }
        if (charts && charts.length > 0) {
          setChartsState(charts);
          setSelectedChartId(charts[0].id);
        }
        if (dashes && dashes.length > 0) {
          setDashboardsState(dashes);
          setSelectedDashboardId(dashes[0].id);
        }
        if (comms && comms.length > 0) {
          setCommentsState(comms);
        }
      } catch (err) {
        console.error('Failed to fetch initial data:', err);
      }
    };
    fetchData();
  }, []);

  const handleAuthSuccess = (selectedWorkspace: string) => {
    setWorkspaceName(selectedWorkspace);
    setView('app');
    setActiveTab('home');
  };

  const handleImportNewDataset = async (newDs: Dataset) => {
    try {
      const savedDs = await api.saveDataset(newDs);
      setDatasetsState(prev => [...prev, savedDs]);
      setSelectedDatasetId(savedDs.id);
      setActiveTab('datasets');
    } catch (err) {
      console.error('Failed to save dataset:', err);
    }
  };

  const handleCreateNewChart = async () => {
    const nextId = `chart-usr-${Date.now()}`;
    const newChart: ChartConfig = {
      id: nextId,
      name: `Untitled Analysis ${chartsState.length + 1}`,
      datasetId: selectedDatasetId,
      type: 'bar',
      xAxis: datasetsState[0]?.columns[0]?.name || '',
      yAxis: datasetsState[0]?.columns[1]?.name || '',
      aggregate: 'sum',
      colorPalette: 'ocean',
      gridVisible: true,
      legendVisible: true,
      animationEnabled: true,
      fontSize: 'base'
    };

    try {
      const savedChart = await api.saveChart(newChart);
      setChartsState(prev => [...prev, savedChart]);
      setSelectedChartId(savedChart.id);
      setActiveTab('visualizations');
    } catch (err) {
      console.error('Failed to create new chart:', err);
    }
  };

  const activeDataset = datasetsState.find(d => d.id === selectedDatasetId) || datasetsState[0];
  const activeChart = chartsState.find(c => c.id === selectedChartId) || chartsState[0];

  return (
    <div id="app-root" className={`min-h-screen ${isDarkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <AnimatePresence mode="wait">

        {/* VIEW 1: LANDING PAGE */}
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <LandingPage
              onGetStarted={() => {
                setAuthMode('login');
                setView('auth');
              }}
              onNavigateToAuth={(mode) => {
                setAuthMode(mode);
                setView('auth');
              }}
            />
          </motion.div>
        )}

        {/* VIEW 2: AUTHENTICATION SCREENS */}
        {view === 'auth' && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <AuthScreens
              initialMode={authMode}
              onAuthSuccess={handleAuthSuccess}
              onNavigateLanding={() => setView('landing')}
            />
          </motion.div>
        )}

        {/* VIEW 3: MAIN DENSE WORKSPACE */}
        {view === 'app' && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-screen overflow-hidden"
          >
            {/* Sidebar Left panel */}
            <Sidebar
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              workspaceName={workspaceName}
              onExitWorkspace={() => setView('landing')}
              isCollapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            {/* Main Visual Panels Frame */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <Toolbar
                onUploadClick={() => setActiveTab('datasets')}
                onSaveClick={async () => {
                  // Global save action - could trigger a full project snapshot
                  try {
                    await Promise.all([
                      ...datasetsState.map(d => api.saveDataset(d)),
                      ...chartsState.map(c => api.saveChart(c)),
                      ...dashboardsState.map(d => api.saveDashboard(d))
                    ]);
                  } catch (err) {
                    console.error('Failed global save:', err);
                  }
                }}
                themeMode={themeMode}
                onChangeThemeMode={setThemeMode}
                isDarkMode={isDarkMode}
                onCommandClick={() => setCommandPaletteOpen(true)}
                workspaceName={workspaceName}
              />

              {/* Dynamic Tabs Inner content renderer */}
              <div className="flex-1 flex overflow-hidden">

                {/* 1. HOME tab (Project stats overview & launchpads) */}
                {activeTab === 'home' && (
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="pb-4 border-b border-slate-200 flex justify-between items-center">
                      <div>
                        <h1 className="text-xl font-medium tracking-tight">Active Project Hub</h1>
                        <p className="text-xs text-slate-500 font-sans mt-0.5">
                          Visual recap of sandbox assets, active data connections, and pending collaboration tasks.
                        </p>
                      </div>
                      <span className="text-[10px] uppercase font-mono bg-slate-200 text-slate-700 px-2 py-1 rounded">
                        Workspace Active
                      </span>
                    </div>

                    {/* Simple summary counts panel */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      {[
                        { title: 'Inbound Datasets', val: datasetsState.length, label: 'Parquet & CSV cached' },
                        { title: 'Visual Blueprints', val: chartsState.length, label: 'Interactive vector layouts' },
                        { title: 'Dashboard Grids', val: dashboardsState.length, label: 'Tableau-style templates' },
                        { title: 'Team discussion logs', val: commentsState.length, label: 'Comments recorded' }
                      ].map((card, idx) => (
                        <div key={idx} className="bg-white p-5 border border-slate-200 rounded shadow-sm">
                          <span className="block text-[10px] uppercase font-mono text-slate-500 font-semibold mb-1">
                            {card.title}
                          </span>
                          <span className="text-2xl font-sans font-semibold text-slate-900 block">
                            {card.val}
                          </span>
                          <span className="text-[10px] text-slate-405 font-sans mt-1">
                            {card.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Split: Direct launchpads & git commits logs */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                      <div className="lg:col-span-7 bg-white rounded border border-slate-200 p-5 shadow-sm space-y-4">
                        <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">Quick launch routes</span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {[
                            { title: 'Ingest New payload', desc: 'Drag CSV or SQL buffers', action: () => setActiveTab('datasets'), icon: <Database className="w-4 h-4 text-slate-600" /> },
                            { title: 'Draft visual charts', desc: 'Map dimensions to axis paths', action: () => setActiveTab('visualizations'), icon: <LineChart className="w-4 h-4 text-slate-600" /> },
                            { title: 'Configure Dashboard grid', desc: 'Arrange snappy cards', action: () => setActiveTab('dashboard'), icon: <GridIcon className="w-4 h-4 text-slate-600" /> },
                            { title: 'Deploy Sandbox template', desc: 'SaaS blueprints marketplace', action: () => setActiveTab('templates'), icon: <Sparkles className="w-4 h-4 text-slate-600" /> }
                          ].map((path, idx) => (
                            <button
                              key={idx}
                              onClick={path.action}
                              className="quick-launch-card p-4 border border-slate-200 hover:border-slate-400 hover:bg-slate-100 text-left rounded transition-colors flex items-start gap-3.5"
                            >
                              <div className="p-1.5 bg-slate-100 rounded shrink-0">
                                {path.icon}
                              </div>
                              <div>
                                <span className="block text-xs font-semibold text-slate-905">{path.title}</span>
                                <span className="block text-[10px] text-slate-500 font-sans mt-1">{path.desc}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Summary discussion board review */}
                      <div className="lg:col-span-5 bg-white rounded border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex justify-between items-center pb-1 border-b border-slate-100">
                          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Latest Team Comments</span>
                          <button onClick={() => setActiveTab('settings')} className="text-[9px] font-mono text-slate-500 hover:text-slate-900">
                            review logs
                          </button>
                        </div>

                        <div className="space-y-3.5">
                          {commentsState.slice(0, 2).map((comm) => (
                            <div key={comm.id} className="p-3 border border-slate-150/50 bg-slate-50/50 rounded text-xs leading-normal font-sans">
                              <span className="block font-mono text-[9px] text-slate-550 mb-1 font-semibold">{comm.user} • {comm.timestamp}</span>
                              <p className="text-slate-700 font-sans text-xs">{comm.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* 2. DATASETS tab */}
                {activeTab === 'datasets' && (
                  <DatasetUpload
                    datasets={datasetsState}
                    selectedDatasetId={selectedDatasetId}
                    onSelectDataset={setSelectedDatasetId}
                    onImportNewDataset={handleImportNewDataset}
                  />
                )}

                {/* 3. VISUALIZATIONS tab */}
                {activeTab === 'visualizations' && (
                  <VizBuilder
                    dataset={activeDataset}
                    datasets={datasetsState}
                    onSelectDataset={setSelectedDatasetId}
                    charts={chartsState}
                    selectedChartId={selectedChartId}
                    onSelectChart={setSelectedChartId}
                    onAddChart={handleCreateNewChart}
                    onSaveChartConfig={async (updated) => {
                      try {
                        const savedChart = await api.saveChart(updated);
                        setChartsState(prev => prev.map(c => c.id === savedChart.id ? savedChart : c));
                      } catch (err) {
                        console.error('Failed to save chart:', err);
                      }
                    }}
                  />
                )}

                {/* 4. DASHBOARD BUILDER tab */}
                {activeTab === 'dashboard' && (
                  <DashboardBuilder
                    dashboards={dashboardsState}
                    charts={chartsState}
                    datasets={datasetsState}
                    selectedDashboardId={selectedDashboardId}
                    onSelectDashboard={setSelectedDashboardId}
                    onUpdateDashboardWidgets={async (id, updated) => {
                      const dash = dashboardsState.find(d => d.id === id);
                      if (dash) {
                        const updatedDash = { ...dash, widgets: updated };
                        try {
                          const savedDash = await api.saveDashboard(updatedDash);
                          setDashboardsState(prev => prev.map(d => d.id === id ? savedDash : d));
                        } catch (err) {
                          console.error('Failed to save dashboard:', err);
                        }
                      }
                    }}
                    onDuplicateDashboard={async (id) => {
                      const dash = dashboardsState.find(d => d.id === id);
                      if (dash) {
                        const newDash: Dashboard = {
                          ...dash,
                          id: `dash-copy-${Date.now()}`,
                          name: `${dash.name} (Copy)`,
                          createdAt: new Date().toISOString()
                        };
                        try {
                          const savedDash = await api.saveDashboard(newDash);
                          setDashboardsState(prev => [...prev, savedDash]);
                          setSelectedDashboardId(savedDash.id);
                        } catch (err) {
                          console.error('Failed to duplicate dashboard:', err);
                        }
                      }
                    }}
                  />
                )}

                {/* 5. TEMPLATES tab */}
                {activeTab === 'templates' && (
                  <TemplatesMarket
                    onAddDashboardFromTemplate={async (name) => {
                      const nextId = `dash-temp-${dashboardsState.length + 1}`;
                      const firstChart = chartsState.length > 0 ? chartsState[0] : null;

                      const newDash: Dashboard = {
                        id: nextId,
                        name: `${name}`,
                        description: 'Sandbox template initialized from public marketplace libraries.',
                        createdAt: new Date().toISOString(),
                        widgets: [
                          {
                            id: `widget-kpi-${nextId}`,
                            title: 'Deployment Success Rate',
                            type: 'kpi',
                            kpiMetric: '98.2%',
                            kpiLabel: 'Standard Ops Metric',
                            kpiSubtext: 'Operating within normal parameters',
                            gridPosition: { w: 4, h: 2 }
                          },
                          {
                            id: `widget-tbl-${nextId}`,
                            title: 'Recent Activity Log',
                            type: 'table',
                            tableHeaders: ['timestamp', 'event_type', 'user_id', 'status'],
                            gridPosition: { w: 12, h: 3 }
                          }
                        ]
                      };

                      if (firstChart) {
                        newDash.widgets.push({
                          id: `widget-chart-${nextId}`,
                          title: firstChart.name,
                          type: 'chart',
                          chartId: firstChart.id,
                          gridPosition: { w: 8, h: 4 }
                        });
                      }

                      try {
                        const savedDash = await api.saveDashboard(newDash);
                        setDashboardsState(prev => [...prev, savedDash]);
                        setSelectedDashboardId(savedDash.id);
                        setActiveTab('dashboard');
                      } catch (err) {
                        console.error('Failed to save template dashboard:', err);
                      }
                    }}
                  />
                )}

                {/* 6. DATA CLEANING tab */}
                {activeTab === 'cleaning' && (
                  <DataCleaning
                    dataset={activeDataset}
                    onUpdateDatasetRowsCount={(updatedRows) => {
                      setDatasetsState(prev => prev.map((d) => d.id === selectedDatasetId ? { ...d, rowsCount: updatedRows } : d));
                    }}
                  />
                )}

                {/* 7. EXPORT CENTER tab */}
                {activeTab === 'export' && (
                  <ExportCenter
                    dataset={activeDataset}
                    activeChart={activeChart}
                  />
                )}

                {/* 8. PYTHON SYSTEM runtime configs tab */}
                {activeTab === 'python' && (
                  <PythonEngine
                    integrations={integrationsState}
                    onToggleIntegration={(key) => {
                      setIntegrationsState(prev => ({ ...prev, [key]: !prev[key] }));
                    }}
                  />
                )}

                {/* 9. EXTERNAL INTEGRATIONS tab */}
                {activeTab === 'integrations' && (
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="pb-4 border-b border-slate-200">
                      <h1 className="text-xl font-medium tracking-tight">Active API & Host Gateways</h1>
                      <p className="text-xs text-slate-500 font-sans mt-0.5">
                        Setup direct corporate database endpoints, Slack hooks alerts pipelines, or cloud bucket connections.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {[
                        { title: 'Slack notifications alerts', desc: 'Trigger Slack bot payloads on completed pipeline data clean operations.', status: 'Not Configured', action: 'Connect Slack' },
                        { title: 'PostgreSQL Direct Gateways', desc: 'Run secure query pipelines directly inside local SQL tables.', status: 'Active (SSO)', action: 'Disconnect' },
                        { title: 'AWS Cloud S3 Buckets', desc: 'Import .csv or .parquet files from corporate storage nodes.', status: 'Not Configured', action: 'Auth AWS' }
                      ].map((item, idx) => (
                        <div key={idx} className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between h-48 shadow-sm">
                          <div>
                            <span className="block text-xs font-semibold text-slate-900 mb-1 tracking-tight">
                              {item.title}
                            </span>
                            <p className="text-[10px] text-slate-505 leading-relaxed font-sans mt-1.5">
                              {item.desc}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-[10px] font-mono pt-3 border-t border-slate-100">
                              <span>STATUS:</span>
                              <span className={item.status.includes('Active') ? 'text-emerald-600 font-bold' : 'text-slate-400 font-medium'}>
                                {item.status}
                              </span>
                            </div>
                            <button
                              className={`w-full py-1.5 rounded text-[10px] font-mono transition-colors ${item.status.includes('Active')
                                ? 'bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100'
                                : 'bg-slate-900 text-white hover:bg-slate-800'
                                }`}
                              onClick={() => alert(`Connecting to ${item.title}...`)}
                            >
                              {item.action}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 10. SYSTEM SETTINGS & CREDENTIALS tab */}
                {activeTab === 'settings' && (
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    <div className="pb-4 border-b border-slate-200">
                      <h1 className="text-xl font-medium tracking-tight">Platform Settings</h1>
                      <p className="text-xs text-slate-505 font-sans mt-0.5">
                        Manage corporate profile tokens, sandbox quotas, encrypted keys, and group permission profiles.
                      </p>
                    </div>

                    {/* Collaboration chat inside Settings also as required by prompt workflows */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                      <div className="lg:col-span-7 bg-white p-6 border border-slate-200 rounded shadow-sm space-y-6">
                        <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block mb-1">Analyst Profile Info</span>

                        <form onSubmit={(e) => { e.preventDefault(); }} className="space-y-4 text-xs font-sans">
                          <div>
                            <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-medium">Full Name</label>
                            <input
                              type="text"
                              value={analystName}
                              onChange={(e) => setAnalystName(e.target.value)}
                              className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-slate-400 mb-1.5 font-medium">Encrypted API Read Token</label>
                            <input
                              type="text"
                              value={apiKeyToken}
                              onChange={(e) => setApiKeyToken(e.target.value)}
                              className="w-full text-xs font-mono px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800"
                            />
                          </div>

                          <div className="flex justify-between items-center pt-2">
                            <div>
                              <span className="block font-semibold text-slate-900">Enforce SSO validations</span>
                              <span className="block text-[10px] text-slate-405 mt-0.5">Encrypts local buffer signatures automatically.</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setSsoActive(!ssoActive)}
                              className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${ssoActive ? 'bg-slate-900' : 'bg-slate-200'
                                }`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${ssoActive ? 'translate-x-4' : 'translate-x-0'}`} />
                            </button>
                          </div>
                        </form>
                      </div>

                      {/* Side comments review */}
                      <div className="lg:col-span-5">
                        <Collaboration
                          comments={commentsState}
                          onAddComment={async (newComm) => {
                            try {
                              const savedComm = await api.addComment(newComm);
                              setCommentsState(prev => [...prev, savedComm]);
                            } catch (err) {
                              console.error('Failed to save comment:', err);
                            }
                          }}
                        />
                      </div>

                    </div>
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* COMMAND PALETTE POPUP */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setCommandPaletteOpen(false);
        }}
        onSelectDatasetByName={(name) => {
          const matched = datasetsState.find(d => d.name === name);
          if (matched) {
            setSelectedDatasetId(matched.id);
            setActiveTab('datasets');
          }
        }}
      />
    </div>
  );
}
