/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Database,
  Sliders,
  Code2,
  Share2,
  FileSpreadsheet,
  CheckCircle,
  TrendingUp,
  LineChart,
  Grid,
  Zap,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToAuth: (mode: 'login' | 'register') => void;
}

export default function LandingPage({ onGetStarted, onNavigateToAuth }: LandingPageProps) {
  const [previewMetric, setPreviewMetric] = useState<'sales' | 'profit' | 'quantity'>('sales');
  const [previewTheme, setPreviewTheme] = useState<'slate' | 'default' | 'ocean'>('slate');

  // Preview data dynamics based on metrics chosen by user
  const previewData = {
    sales: [
      { category: 'Technology', val: 731, color: 'bg-slate-700' },
      { category: 'Furniture', val: 564, color: 'bg-slate-500' },
      { category: 'Office Supplies', val: 342, color: 'bg-slate-400' },
      { category: 'Devices', val: 218, color: 'bg-slate-300' }
    ],
    profit: [
      { category: 'Technology', val: 219, color: 'bg-emerald-600' },
      { category: 'Furniture', val: -104, color: 'bg-rose-600' },
      { category: 'Office Supplies', val: 85, color: 'bg-emerald-500' },
      { category: 'Devices', val: 45, color: 'bg-emerald-400' }
    ],
    quantity: [
      { category: 'Technology', val: 380, color: 'bg-amber-600' },
      { category: 'Furniture', val: 490, color: 'bg-amber-500' },
      { category: 'Office Supplies', val: 920, color: 'bg-amber-400' },
      { category: 'Devices', val: 154, color: 'bg-amber-300' }
    ]
  };

  const currentPreviewData = previewData[previewMetric];

  const getThemeClasses = () => {
    switch (previewTheme) {
      case 'ocean':
        return 'text-sky-600 border-sky-300 bg-sky-50 bg-opacity-40';
      case 'default':
        return 'text-amber-600 border-amber-300 bg-amber-50 bg-opacity-40';
      default:
        return 'text-slate-700 border-slate-300 bg-slate-50 bg-opacity-40';
    }
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-slate-200">
      {/* Header Layout */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-mono font-bold text-sm tracking-tighter shadow-sm">
              P
            </div>
            <span className="font-sans font-black text-lg tracking-tight text-blue-600 dark:text-blue-500">PrismFlow</span>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-slate-105 text-slate-600 border border-slate-200">SaaS Suite</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Platform Capabilities</a>
            <a href="#workflow" className="hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#libraries" className="hover:text-slate-900 transition-colors">Ecosystem Bindings</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Enterprise Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              id="landing-signin-btn"
              onClick={() => onNavigateToAuth('login')}
              className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign In
            </button>
            <button
              id="landing-signup-btn"
              onClick={() => onNavigateToAuth('register')}
              className="px-4 py-1.5 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 rounded transition-colors shadow-sm"
            >
              Deploy Workspace
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50/60 text-blue-700 text-xs font-semibold w-max mb-6 border border-blue-100 shadow-sm animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin-slow" />
              <span>No-code workspace for production analytics</span>
            </div>
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-[1.1] mb-6">
              Visual layer for <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">python data</span> ecosystems.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Design interactive dashboards, profile schemas, and map coordinate layers visually. 
              Export production-ready Plotly, Seaborn, Matplotlib, Streamlit, and Dash code templates instantly, bypassing slow markup engineering.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <motion.button
                id="hero-cta-btn"
                onClick={onGetStarted}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                <span>Initialize Active Workspace</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.a
                whileHover={{ backgroundColor: '#f1f5f9' }}
                href="#workflow"
                className="px-6 py-3 font-medium text-slate-700 border border-slate-300 rounded transition-all flex items-center justify-center"
              >
                Technical Specifications
              </motion.a>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6 font-mono text-xs text-slate-500">
              <div>
                <span className="block text-lg font-semibold text-slate-900">0 ms</span>
                client cold-start latency
              </div>
              <div>
                <span className="block text-lg font-semibold text-slate-900">100%</span>
                declarative Python exports
              </div>
              <div>
                <span className="block text-lg font-semibold text-slate-900">Zero</span>
                cloud storage locking
              </div>
            </div>
          </motion.div>

          {/* Interactive Live Preview Component */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-lg border border-slate-200 shadow-xl overflow-hidden">
              {/* Fake Window bar */}
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-slate-700 block"></span>
                  <span className="w-3 h-3 rounded-full bg-slate-600 block"></span>
                  <span className="w-3 h-3 rounded-full bg-slate-500 block"></span>
                </div>
                <div className="text-slate-400 text-xs font-mono select-none">
                  prismflow-workspace://preview-client
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/35">
                  LIVE COMPILING
                </span>
              </div>

              <div className="p-5 bg-slate-50">
                <div className="flex flex-col gap-4">
                  
                  {/* Real interactive controller triggers graph shifts */}
                  <div className="bg-white p-4 rounded border border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-500 mb-1">Interactive Dimensions</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setPreviewMetric('sales')}
                          className={`px-2.5 py-1 text-xs rounded border transition-all ${
                            previewMetric === 'sales' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          Ecom Revenue
                        </button>
                        <button
                          onClick={() => setPreviewMetric('profit')}
                          className={`px-2.5 py-1 text-xs rounded border transition-all ${
                            previewMetric === 'profit' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          Net Margins
                        </button>
                        <button
                          onClick={() => setPreviewMetric('quantity')}
                          className={`px-2.5 py-1 text-xs rounded border transition-all ${
                            previewMetric === 'quantity' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          Unit Quantity
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-500 mb-1">Color Palette</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setPreviewTheme('slate')}
                          className={`w-5 h-5 rounded bg-slate-700 border ${previewTheme === 'slate' ? 'ring-2 ring-offset-2 ring-slate-800' : ''}`}
                          title="Slate Theme"
                        />
                        <button
                          onClick={() => setPreviewTheme('default')}
                          className={`w-5 h-5 rounded bg-amber-600 border ${previewTheme === 'default' ? 'ring-2 ring-offset-2 ring-amber-600' : ''}`}
                          title="Warm Theme"
                        />
                        <button
                          onClick={() => setPreviewTheme('ocean')}
                          className={`w-5 h-5 rounded bg-sky-600 border ${previewTheme === 'ocean' ? 'ring-2 ring-offset-2 ring-sky-600' : ''}`}
                          title="Ocean Theme"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Render Chart Block */}
                  <div className="bg-white p-5 rounded border border-slate-200">
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Live Rendered Visualisation</h4>
                        <span className="text-xs text-slate-500 font-mono">X-Axis: category | Y-Axis: {previewMetric}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono border ${getThemeClasses()}`}>
                        {previewTheme} preset
                      </span>
                    </div>

                    <div className="space-y-3.5 py-2">
                      {currentPreviewData.map((d, idx) => {
                        // Max value representation to render clean CSS percentages
                        const maxVal = Math.max(...currentPreviewData.map(c => Math.abs(c.val)));
                        const widthPct = Math.max(12, Math.min(100, (Math.abs(d.val) / maxVal) * 100));
                        const isNegative = d.val < 0;

                        return (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-slate-600">
                              <span>{d.category}</span>
                              <span className={isNegative ? 'text-rose-600' : 'text-slate-900 font-medium'}>
                                {isNegative ? '-' : ''}${Math.abs(d.val)}k
                              </span>
                            </div>
                            <div className="h-4 w-full bg-slate-100 rounded-sm overflow-hidden flex">
                              <div
                                style={{ width: `${widthPct}%` }}
                                className={`h-full rounded-sm transition-all duration-300 ${
                                  previewTheme === 'ocean' ? 'bg-sky-500' : previewTheme === 'default' ? 'bg-amber-500' : d.color
                                }`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reactive Code Segment Panel */}
                  <div className="bg-slate-900 p-4 rounded border border-slate-800 text-slate-300 font-mono text-[11px] leading-relaxed">
                    <div className="flex justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-800 mb-2">
                      <span>PLOTLY PYTHON TRANSLATOR</span>
                      <span>UTF-8 CODECHUNK</span>
                    </div>
                    <p className="text-emerald-400">import plotly.express as px</p>
                    <p className="text-slate-400"># Reactive engine generates this visual mapping schema:</p>
                    <p>fig = px.<span className="text-amber-400">{previewMetric === 'quantity' ? 'histogram' : 'bar'}</span>(</p>
                    <p className="pl-4">df, x=<span className="text-sky-300">"category"</span>, y=<span className="text-sky-300">"{previewMetric}"</span>,</p>
                    <p className="pl-4">color=<span className="text-sky-300">"category"</span>,</p>
                    <p className="pl-4">template=<span className="text-sky-300">"plotly_white"</span>,</p>
                    <p className="pl-4">color_discrete_sequence=px.colors.qualitative.<span className="text-emerald-400">{previewTheme === 'ocean' ? 'Plotly' : 'Pastel'}</span></p>
                    <p>)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Supported Libraries */}
      <section id="libraries" className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-xs uppercase font-semibold text-slate-500 tracking-widest font-mono mb-2">
              Ecosystem Compliance
            </h2>
            <p className="text-sm font-sans text-slate-600">
              Generates compliant render-configs matching multiple native Python graphing and framework compilers out-of-the-box.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { name: 'Plotly Express', desc: 'JSON Schemas' },
              { name: 'Seaborn', desc: 'Matplotlib Engine' },
              { name: 'Streamlit', desc: 'st.dataframe & plots' },
              { name: 'Dash Suite', desc: 'Reactive Layouts' },
              { name: 'Altair', desc: 'Vega specifications' },
              { name: 'Bokeh', desc: 'HTML Canvases' },
              { name: 'Shiny Python', desc: 'Reactive server-side' },
              { name: 'Scikit-learn', desc: 'Data Pipeline steps' }
            ].map((lib, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded text-center">
                <span className="block text-xs font-semibold text-slate-900 tracking-tight font-sans">
                  {lib.name}
                </span>
                <span className="block text-[10px] font-mono text-slate-500 mt-1">
                  {lib.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps/Workflow Section */}
      <section id="workflow" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono font-semibold text-slate-500 tracking-wider">Operational Lifecycle</span>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 mt-2">
              No-code visuals, professional code exports.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                icon: <Database className="w-5 h-5 text-slate-700" />,
                title: 'Data Ingestion',
                desc: 'Upload standard datasets. Profile distributions, types, missing fields, and statistics immediately.'
              },
              {
                step: '02',
                icon: <Sliders className="w-5 h-5 text-slate-700" />,
                title: 'Dynamic Mapping',
                desc: 'Select variables for X-axis, color, aggregation types, and filters with live SVG previews.'
              },
              {
                step: '03',
                icon: <Layers className="w-5 h-5 text-slate-700" />,
                title: 'Dashboard Assembly',
                desc: 'Organize KPI cards, summaries, and charts on an interactive snapping grid module.'
              },
              {
                step: '04',
                icon: <Code2 className="w-5 h-5 text-slate-700" />,
                title: 'Python Compilation',
                desc: 'Download fully integrated Python script files that replicate your design, ready for server deployment.'
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded border border-slate-200 relative group hover:border-slate-400 transition-colors">
                <span className="absolute top-4 right-4 text-3xl font-mono font-bold text-slate-100 group-hover:text-slate-200/60 transition-colors">
                  {step.step}
                </span>
                <div className="p-2 bg-slate-100 rounded w-max mb-5">
                  {step.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 font-sans tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail Section */}
      <section id="features" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <span className="text-xs uppercase font-mono font-semibold text-slate-500 tracking-wider">Product Scope</span>
              <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 mt-2 mb-6">
                Engineered for serious analytics workloads.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                PrismFlow has been developed from the ground up for technical analysts, business operations teams, and product managers who require accurate visual modeling without the overhead of learning custom GUI formatting APIs.
              </p>

              <div className="space-y-4">
                {[
                  'Automatic column type categorization & warning flags',
                  'High frequency interactive mapping previews',
                  'Flexible multidimensional chart customization',
                  'Industry-compliant enterprise layout grids',
                  'Virtual Python runtime simulations'
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-slate-800 mt-1 shrink-0" />
                    <span className="text-xs font-medium text-slate-700">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <FileSpreadsheet className="w-5 h-5 text-slate-700" />,
                  title: 'Parquet, CSV & SQL Native',
                  desc: 'Import schema distributions from remote sql, nested JSON, local CSVs, or optimized Parquet tables seamlessly.'
                },
                {
                  icon: <LineChart className="w-5 h-5 text-slate-700" />,
                  title: '14+ Viz Formats',
                  desc: 'Craft Heatmaps, Histograms, Sankey charts, box plots, maps, treemaps, and custom KPI cards with pristine style specs.'
                },
                {
                  icon: <Grid className="w-5 h-5 text-slate-700" />,
                  title: 'Grid Snapping Builder',
                  desc: 'Resize and re-arrange visualization widgets easily. Toggle global and interactive chart-level data filters.'
                },
                {
                  icon: <Share2 className="w-5 h-5 text-slate-700" />,
                  title: 'DevOps & Collaboration',
                  desc: 'Save project histories, log workspace modifications, record collaboration comments, and review draft iterations.'
                }
              ].map((box, idx) => (
                <div key={idx} className="border border-slate-200 p-6 rounded bg-slate-50">
                  <div className="p-2 bg-white border border-slate-200 rounded w-max mb-4">
                    {box.icon}
                  </div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    {box.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {box.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono font-semibold text-slate-500 tracking-wider">Predictable Pricing</span>
            <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 mt-2">
              Scale with your data operations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Developer Sandbox',
                price: '$0',
                period: 'forever',
                desc: 'Perfect for individual analyst explorations and local workspace prototyping.',
                features: [
                  'Import up to 10MB individual files',
                  'Create bar, line, box & pie metrics',
                  'Basic clean Pandas code script exports',
                  'Single workspace session instance',
                  'Standard HTTP support'
                ],
                cta: 'Launch Core Sandbox',
                accent: false
              },
              {
                title: 'Operations Pro',
                price: '$49',
                period: 'per seat / mo',
                desc: 'For modern teams looking to publish interactive reports and shared visualizations.',
                features: [
                  'Import CSV, Parquet & JSON up to 2GB',
                  'All 14+ visualization layout charts',
                  'Export Plotly, Streamlit, and Dash scripts',
                  'Shared comments & workspace version tracking',
                  'Custom corporate styling palettes',
                  'Priority SRE runtime support'
                ],
                cta: 'Deploy Pro Instance',
                accent: true
              },
              {
                title: 'Enterprise Dedicated',
                price: '$180',
                period: 'per seat / mo',
                desc: 'Tailored for regulated compliance pools, high volume nodes, and custom SSO grids.',
                features: [
                  'No individual file volume limit boundaries',
                  'Direct production SQL read gateways',
                  'Custom Jupyter/VPC notebook configurations',
                  'Automated scheduled report distributions',
                  'Dedicated node environment servers',
                  'Custom SLA contracts'
                ],
                cta: 'Initiate Enterprise Demo',
                accent: false
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-lg border p-8 flex flex-col justify-between relative ${
                  plan.accent ? 'border-slate-900 ring-1 ring-slate-900 shadow-lg' : 'border-slate-200 shadow-sm'
                }`}
              >
                {plan.accent && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded">
                    PREMIUM CHOICE
                  </span>
                )}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {plan.title}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-sans font-medium tracking-tight text-slate-900">{plan.price}</span>
                    <span className="text-xs text-slate-500 font-mono">/{plan.period}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {plan.desc}
                  </p>

                  <div className="border-t border-slate-100 pt-6 mt-6 space-y-3">
                    {plan.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-700">
                        <CheckCircle className={`w-3.5 h-3.5 shrink-0 ${plan.accent ? 'text-slate-900' : 'text-slate-400'}`} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  id={`cta-btn-${idx}`}
                  onClick={onGetStarted}
                  className={`w-full py-2.5 rounded text-xs font-medium tracking-wide mt-8 transition-colors ${
                    plan.accent ? 'bg-slate-900 hover:bg-slate-800 text-white' : 'border border-slate-300 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Area */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center font-mono font-bold text-xs">
                P
              </div>
              <span className="font-sans font-semibold text-sm tracking-tight">PrismFlow Analytics</span>
            </div>
            <p className="text-[11px] leading-relaxed mb-4 text-slate-400">
              Low-code visualization framework, mapping components, and automated code-block translators for streamlined Python analytics workflow architectures.
            </p>
            <span className="text-[10px] font-mono text-slate-500">
              © 2026 PrismFlow Inc. Registered Patent Pending.
            </span>
          </div>

          <div>
            <h4 className="text-white font-mono font-semibold uppercase tracking-wider mb-4">Product Guides</h4>
            <ul className="space-y-2 font-sans">
              <li><a href="#" className="hover:text-white transition-colors">Plotly Translation Rules</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Streamlit Host Config</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SQL Connector Schema</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Profiling Warning Metrics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-mono font-semibold uppercase tracking-wider mb-4">Integrations</h4>
            <ul className="space-y-2 font-sans">
              <li><a href="#" className="hover:text-white transition-colors">Pandas Aggregation Specs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Altair Vega Schema Maps</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seaborn Style Layout Library</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pyodide Webassembly Client</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-mono font-semibold uppercase tracking-wider mb-4">Enterprise Compliance</h4>
            <ul className="space-y-2 font-sans">
              <li><a href="#" className="hover:text-white transition-colors">Secure Workspace Isolation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SOC2 Compliance Logs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Open Source Licensing SLA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status Feed [99.98%]</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
