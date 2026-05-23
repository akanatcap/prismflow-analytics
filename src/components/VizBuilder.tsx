/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sliders,
  Palette,
  Eye,
  Settings,
  Grid,
  BarChart4,
  Settings2,
  ArrowRight,
  RefreshCw,
  Plus,
  Database,
  X
} from 'lucide-react';
import { Dataset, ChartConfig, ChartType } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  Legend,
  AreaChart,
  Area,
  LabelList
} from 'recharts';
import AiChatbot from './AiChatbot';
import ChartRenderer from './ChartRenderer';

interface SamplePoint {
  label: string;
  value: number;
  percentage?: string;
  percent?: string;
  height?: string;
  colorIdx?: number;
  cx?: number;
  cy?: number;
  size?: number;
}

interface VizBuilderProps {
  dataset: Dataset;
  datasets: Dataset[];
  onSelectDataset: (id: string) => void;
  charts: ChartConfig[];
  selectedChartId: string;
  onSelectChart: (id: string) => void;
  onAddChart: () => void;
  onSaveChartConfig: (updated: ChartConfig) => void;
}

export default function VizBuilder({
  dataset,
  datasets,
  onSelectDataset,
  charts,
  selectedChartId,
  onSelectChart,
  onAddChart,
  onSaveChartConfig
}: VizBuilderProps) {
  const activeChart = charts.find(c => c.id === selectedChartId) || charts[0];

  // Prop guards to prevent blank screen if data is missing
  if (!activeChart) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-12 text-center">
        <div className="max-w-md space-y-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <Settings2 className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Analysis Initialized</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-sans">Initialize your workspace by clicking "New Analysis" in the dashboard or sidebar.</p>
            <button
              onClick={onAddChart}
              className="mt-6 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all"
            >
              Start New Analysis
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!dataset) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-12 text-center">
        <div className="max-w-md space-y-4">
          <Database className="w-16 h-16 text-slate-200 dark:text-slate-800 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Dataset Active</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-sans">Select a source dataset from the sidebar or upload a new flat file to begin mapping visuals.</p>
        </div>
      </div>
    );
  }

  // Local state reflecting active configuration
  const [xAxis, setXAxis] = useState(activeChart.xAxis || '');
  const [yAxis, setYAxis] = useState(activeChart.yAxis || '');
  const [colorBy, setColorBy] = useState(activeChart.colorBy || '');
  const [type, setType] = useState<ChartType>(activeChart.type || 'bar');
  const [aggregate, setAggregate] = useState<ChartConfig['aggregate']>(activeChart.aggregate || 'sum');
  const [colorPalette, setColorPalette] = useState<ChartConfig['colorPalette']>(activeChart.colorPalette || 'default');
  const [gridVisible, setGridVisible] = useState(activeChart.gridVisible ?? true);
  const [legendVisible, setLegendVisible] = useState(activeChart.legendVisible ?? true);
  const [animationEnabled, setAnimationEnabled] = useState(activeChart.animationEnabled ?? true);
  const [fontSize, setFontSize] = useState<ChartConfig['fontSize']>(activeChart.fontSize || 'base');
  const [filterColumn, setFilterColumn] = useState(activeChart.filterColumn || '');
  const [filterValue, setFilterValue] = useState(activeChart.filterValue || '');

  const [vizLibrary, setVizLibrary] = useState<'recharts' | 'plotly' | 'seaborn' | 'matplotlib'>('recharts');
  const [legendPosition, setLegendPosition] = useState<'top' | 'bottom' | 'left' | 'right'>(activeChart.legendPosition || 'top');
  const [showLabels, setShowLabels] = useState(activeChart.showLabels || false);
  const [yAxisScale, setYAxisScale] = useState<'linear' | 'log'>(activeChart.yAxisScale || 'linear');
  const [primaryColor, setPrimaryColor] = useState(activeChart.primaryColor || '');
  const [chartTitle, setChartTitle] = useState(activeChart.chartTitle || '');
  const [chartBg, setChartBg] = useState(activeChart.chartBg || '');
  const [headingFont, setHeadingFont] = useState<'inter' | 'mono' | 'serif'>(activeChart.headingFont || 'inter');
  const [renderedImageUrl, setRenderedImageUrl] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);

  // Sync state with backend image if non-interactive engine is selected
  useEffect(() => {
    if (vizLibrary !== 'recharts') {
      handleNonInteractiveRender();
    } else {
      setRenderedImageUrl(null);
    }
  }, [vizLibrary, type, xAxis, yAxis, aggregate, colorPalette, gridVisible]);

  const handleNonInteractiveRender = async () => {
    setIsRendering(true);
    try {
      const response = await fetch('/api/viz/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          library: vizLibrary,
          config: { type, xAxis, yAxis, aggregate, colorPalette, gridVisible },
          datasetId: dataset.id
        })
      });
      const data = await response.json();
      if (data.success) {
        setRenderedImageUrl(`data:image/png;base64,${data.image}`);
      }
    } catch (err) {
      console.error("Backend render failed", err);
    } finally {
      setIsRendering(false);
    }
  };


  // Keep state sync with active chart selection changes
  useEffect(() => {
    if (activeChart) {
      setXAxis(activeChart.xAxis || '');
      setYAxis(activeChart.yAxis || '');
      setColorBy(activeChart.colorBy || '');
      setType(activeChart.type || 'bar');
      setAggregate(activeChart.aggregate || 'sum');
      setColorPalette(activeChart.colorPalette || 'default');
      setGridVisible(activeChart.gridVisible ?? true);
      setLegendVisible(activeChart.legendVisible ?? true);
      setAnimationEnabled(activeChart.animationEnabled ?? true);
      setFontSize(activeChart.fontSize || 'base');
      setFilterColumn(activeChart.filterColumn || '');
      setFilterValue(activeChart.filterValue || '');
      setVizLibrary(activeChart.vizLibrary || 'recharts');
      setLegendPosition(activeChart.legendPosition || 'top');
      setShowLabels(activeChart.showLabels || false);
      setYAxisScale(activeChart.yAxisScale || 'linear');
      setPrimaryColor(activeChart.primaryColor || '');
      setChartTitle(activeChart.chartTitle || '');
      setChartBg(activeChart.chartBg || '');
      setHeadingFont(activeChart.headingFont || 'inter');
    }
  }, [selectedChartId, activeChart]);

  // Handle saving of changed visualization parameter
  const triggerSave = () => {
    onSaveChartConfig({
      ...activeChart,
      xAxis,
      yAxis,
      colorBy: colorBy || undefined,
      type,
      aggregate,
      colorPalette,
      gridVisible,
      legendVisible,
      animationEnabled,
      fontSize,
      vizLibrary,
      legendPosition,
      showLabels,
      yAxisScale,
      primaryColor: primaryColor || undefined,
      chartTitle: chartTitle || undefined,
      chartBg: chartBg || undefined,
      headingFont,
      filterColumn: filterColumn || undefined,
      filterValue: filterValue || undefined
    });
  };

  const applyAiSuggestion = (s: any) => {
    setType(s.type as ChartType);
    setXAxis(s.xAxis);
    setYAxis(s.yAxis);
    setAggregate(s.aggregate as any);
    triggerSave();
  };

  // Render palette styling helpers
  const getPaletteColors = () => {
    switch (colorPalette) {
      case 'ocean':
        return ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd'];
      case 'slate':
        return ['#475569', '#64748b', '#94a3b8', '#cbd5e1'];
      case 'sunset':
        return ['#ea580c', '#f97316', '#fb923c', '#ffedd5'];
      case 'emerald':
        return ['#059669', '#10b981', '#34d399', '#a7f3d0'];
      default:
        return ['#2563eb', '#3b82f6', '#60a5fa', '#bfdbfe'];
    }
  };

  const getPaletteBg = (idx: number) => {
    switch (colorPalette) {
      case 'ocean':
        return ['bg-sky-600', 'bg-sky-500', 'bg-sky-400', 'bg-sky-300'][idx % 4];
      case 'slate':
        return ['bg-slate-700', 'bg-slate-500', 'bg-slate-400', 'bg-slate-350'][idx % 4];
      case 'sunset':
        return ['bg-orange-600', 'bg-orange-500', 'bg-orange-400', 'bg-orange-300'][idx % 4];
      case 'emerald':
        return ['bg-emerald-600', 'bg-emerald-500', 'bg-emerald-400', 'bg-emerald-300'][idx % 4];
      default:
        return ['bg-blue-600', 'bg-blue-500', 'bg-blue-400', 'bg-blue-300'][idx % 4];
    }
  };

  const getVisualizationDataPoints = (): SamplePoint[] => {
    const dataPoints: SamplePoint[] = [];
    if (dataset && dataset.data && dataset.data.length > 0) {
      if (type === 'bar' || type === 'pie' || type === 'area' || type === 'histogram') {
        const groups: Record<string, number[]> = {};
        dataset.data.forEach(row => {
          const rawKey = row[xAxis] !== undefined ? row[xAxis] : 'Other';
          const key = rawKey === null || rawKey === undefined ? 'Unknown' : String(rawKey);
          const val = parseFloat(row[yAxis]);
          const numValue = isNaN(val) ? 0 : val;
          if (!groups[key]) groups[key] = [];
          groups[key].push(numValue);
        });

        const keys = Object.keys(groups);
        let aggregated = keys.map(key => {
          const vals = groups[key];
          let finalVal = 0;
          if (aggregate === 'mean') {
            const sum = vals.reduce((a, b) => a + b, 0);
            finalVal = vals.length > 0 ? parseFloat((sum / vals.length).toFixed(1)) : 0;
          } else if (aggregate === 'count') {
            finalVal = vals.length;
          } else if (aggregate === 'max') {
            finalVal = Math.max(...vals);
          } else {
            finalVal = parseFloat(vals.reduce((a, b) => a + b, 0).toFixed(1));
          }
          return { label: key, value: finalVal };
        });

        aggregated = aggregated.slice(0, 5);
        const totalSum = aggregated.reduce((a, b) => a + b.value, 0);
        const maxVal = Math.max(...aggregated.map(a => a.value), 1);

        aggregated.forEach((item, index) => {
          const percentage = totalSum > 0 ? Math.round((item.value / totalSum) * 100) : 0;
          const heightPercent = Math.min(100, Math.round((item.value / maxVal) * 100));
          dataPoints.push({
            label: item.label,
            value: item.value,
            percentage: `${percentage}%`,
            percent: `${percentage}%`,
            height: `${heightPercent}%`,
            colorIdx: index
          });
        });
        return dataPoints;
      } else if (type === 'scatter') {
        const rows = dataset.data.slice(0, 6);
        const xColMeta = dataset.columns.find(c => c.name === xAxis);
        const yColMeta = dataset.columns.find(c => c.name === yAxis);
        const xMin = xColMeta && typeof xColMeta.min === 'number' ? xColMeta.min : 0;
        const xMax = xColMeta && typeof xColMeta.max === 'number' ? xColMeta.max : 100;
        const yMin = yColMeta && typeof yColMeta.min === 'number' ? yColMeta.min : 0;
        const yMax = yColMeta && typeof yColMeta.max === 'number' ? yColMeta.max : 100;

        rows.forEach((row, index) => {
          const rawX = parseFloat(row[xAxis]);
          const rawY = parseFloat(row[yAxis]);
          const xNum = isNaN(rawX) ? 50 : rawX;
          const yNum = isNaN(rawY) ? 50 : rawY;

          const rangeX = (xMax as number) - (xMin as number) || 100;
          const rangeY = (yMax as number) - (yMin as number) || 100;
          const cxPercent = Math.max(10, Math.min(90, Math.round(((xNum - (xMin as number)) / rangeX) * 100)));
          const cyPercent = Math.max(10, Math.min(90, Math.round(((yNum - (yMin as number)) / rangeY) * 100)));

          dataPoints.push({
            label: `Pt ${index + 1}`,
            cx: cxPercent,
            cy: cyPercent,
            size: 8 + (index * 1.5),
            value: yNum
          });
        });
        return dataPoints;
      } else if (type === 'line') {
        const rows = dataset.data.slice(0, 8);
        const yColMeta = dataset.columns.find(c => c.name === yAxis);
        const yMin = yColMeta && typeof yColMeta.min === 'number' ? yColMeta.min : 0;
        const yMax = yColMeta && typeof yColMeta.max === 'number' ? yColMeta.max : 100;

        rows.forEach((row, index) => {
          const rawX = row[xAxis];
          const rawY = parseFloat(row[yAxis]);
          let label = rawX === null || rawX === undefined ? `P-${index}` : String(rawX);
          if (label.length > 10) label = label.substring(5, 10);
          const yNum = isNaN(rawY) ? 50 : rawY;
          const rangeY = (yMax as number) - (yMin as number) || 100;
          const cyPercent = Math.max(10, Math.min(90, Math.round(((yNum - (yMin as number)) / rangeY) * 100)));

          dataPoints.push({ label, value: yNum, cy: cyPercent });
        });
        return dataPoints;
      }
    }
    return [
      { label: 'Alpha', value: 300, height: '40%', percentage: '30%' },
      { label: 'Beta', value: 500, height: '70%', percentage: '50%' },
      { label: 'Gamma', value: 200, height: '30%', percentage: '20%' },
    ];
  };

  const previewPoints = getVisualizationDataPoints();

  return (
    <div id="viz-builder-root" className="flex-1 overflow-hidden flex font-sans bg-slate-50 dark:bg-slate-950">

      {/* 1. Left side controls */}
      <div className="w-80 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 overflow-y-auto shrink-0 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">
              Axis Mapping Panel
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                Visualization Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ChartType)}
                className="w-full font-mono text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="bar">Bar Chart Mapping</option>
                <option value="line">Line Graph Sequence</option>
                <option value="area">Area Chart Fill</option>
                <option value="scatter">Relational Scatter Coordinates</option>
                <option value="pie">Aggregated Pie Sector</option>
                <option value="heatmap">Density Heatmap</option>
                <option value="histogram">Distribution Histogram</option>
                <option value="box">Statistical Box Plot</option>
                <option value="kpi">Metric KPI Card</option>
                <option value="table">Interactive Data Table</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                Dimension (X-Axis)
              </label>
              <select
                value={xAxis}
                onChange={(e) => setXAxis(e.target.value)}
                className="w-full font-mono text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                {dataset.columns.map(col => <option key={col.name} value={col.name}>{col.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                Metric (Y-Axis)
              </label>
              <select
                value={yAxis}
                onChange={(e) => setYAxis(e.target.value)}
                className="w-full font-mono text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                {dataset.columns.map(col => <option key={col.name} value={col.name}>{col.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                Aggregation
              </label>
              <select
                value={aggregate}
                onChange={(e) => setAggregate(e.target.value as ChartConfig['aggregate'])}
                className="w-full font-mono text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="none">None</option>
                <option value="sum">Sum</option>
                <option value="mean">Mean</option>
                <option value="count">Count</option>
                <option value="max">Max</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-1.5 font-medium">
                Visualization Engine
              </label>
              <select
                value={vizLibrary}
                onChange={(e) => setVizLibrary(e.target.value as any)}
                className="w-full font-mono text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="recharts">Recharts (Interactive)</option>
                <option value="plotly">Plotly (Scientific)</option>
                <option value="seaborn">Seaborn (Statistical)</option>
                <option value="matplotlib">Matplotlib (Static)</option>
              </select>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 font-medium">
                Preferences
              </label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Show Grid</span>
                  <button
                    onClick={() => setGridVisible(!gridVisible)}
                    className={`w-8 h-4 rounded-full p-0.5 transition-all ${gridVisible ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`w-3 h-3 rounded-full bg-white transition-all ${gridVisible ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Show Legend</span>
                  <button
                    onClick={() => setLegendVisible(!legendVisible)}
                    className={`w-8 h-4 rounded-full p-0.5 transition-all ${legendVisible ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`w-3 h-3 rounded-full bg-white transition-all ${legendVisible ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
                {legendVisible && (
                  <div className="pl-2 space-y-2">
                    <label className="text-[9px] uppercase text-slate-400 font-bold">Position</label>
                    <div className="flex gap-1">
                      {['top', 'bottom', 'left', 'right'].map(pos => (
                        <button
                          key={pos}
                          onClick={() => setLegendPosition(pos as any)}
                          className={`flex-1 py-1 text-[9px] border rounded transition-all ${legendPosition === pos ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'border-slate-200 text-slate-400'}`}
                        >
                          {pos}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Data Labels</span>
                  <button
                    onClick={() => setShowLabels(!showLabels)}
                    className={`w-8 h-4 rounded-full p-0.5 transition-all ${showLabels ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    <div className={`w-3 h-3 rounded-full bg-white transition-all ${showLabels ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Y-Axis Scale</span>
                  <div className="flex gap-1">
                    {['linear', 'log'].map(s => (
                      <button
                        key={s}
                        onClick={() => setYAxisScale(s as any)}
                        className={`flex-1 py-1 text-[9px] border rounded transition-all ${yAxisScale === s ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'border-slate-200 text-slate-400'}`}
                      >
                        {s.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                {/* -- Color Wheel Picker -- */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Series Color</span>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={primaryColor || '#6366f1'}
                      onChange={e => setPrimaryColor(e.target.value)}
                      title="Pick series color"
                    />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-mono">{primaryColor || 'auto'}</span>
                      {primaryColor && (
                        <button
                          onClick={() => setPrimaryColor('')}
                          className="text-[9px] text-indigo-500 hover-subtle underline mt-0.5 text-left"
                        >reset to auto</button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* == TEXT & STYLE CUSTOMIZATION == */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 font-medium">
                Text & Style
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-[9px] uppercase text-slate-400 mb-1">Chart Heading</label>
                  <input
                    type="text"
                    value={chartTitle}
                    onChange={e => setChartTitle(e.target.value)}
                    placeholder="e.g. Sales by Region"
                    className="w-full font-sans text-xs px-2 py-1.5 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase text-slate-400 mb-1">Heading Font</label>
                  <div className="flex gap-1">
                    {(['inter', 'mono', 'serif'] as const).map(f => (
                      <button
                        key={f}
                        onClick={() => setHeadingFont(f)}
                        className={`flex-1 py-1 text-[9px] border rounded transition-all hover-subtle ${headingFont === f ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'border-slate-200 text-slate-400'}`}
                      >
                        {f === 'inter' ? 'Sans' : f === 'mono' ? 'Mono' : 'Serif'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[9px] uppercase text-slate-400 mb-1.5">Chart Background</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={chartBg || '#ffffff'}
                      onChange={e => setChartBg(e.target.value)}
                      title="Pick chart background color"
                    />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-mono">{chartBg || 'auto'}</span>
                      {chartBg && (
                        <button
                          onClick={() => setChartBg('')}
                          className="text-[9px] text-indigo-500 hover-subtle underline mt-0.5 text-left"
                        >reset</button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={triggerSave}
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs rounded transition-all flex items-center justify-center gap-1.5 mt-4"
        >
          <span>Apply Configuration</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 shadow-sm relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700 hidden sm:block">
              <Database className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[200px]">
                {activeChart.name}
              </h1>
              <div className="flex items-center gap-2">
                <select
                  value={dataset.id}
                  onChange={(e) => onSelectDataset(e.target.value)}
                  className="bg-transparent border-none text-[10px] font-mono text-slate-500 uppercase tracking-widest focus:outline-none cursor-pointer"
                >
                  {datasets.map(ds => <option key={ds.id} value={ds.id}>{ds.name}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onAddChart}
              className="px-2.5 py-1.5 bg-slate-900 dark:bg-indigo-600 text-white text-[10px] font-bold uppercase rounded flex items-center gap-1.5"
            >
              <Plus className="w-3 h-3" /> New Analysis
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {/* Chart selector tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {charts.map(c => (
              <button
                key={c.id}
                onClick={() => onSelectChart(c.id)}
                className={`px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase transition-all whitespace-nowrap ${c.id === selectedChartId
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-indigo-400'
                  }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-xl min-h-[400px] flex flex-col relative group"
            style={chartBg ? { backgroundColor: chartBg } : undefined}
          >

            <div className="flex justify-between items-start mb-12">
              <div className="space-y-1">
                <h3 className={`text-lg font-bold text-slate-900 dark:text-white tracking-tight ${headingFont === 'mono' ? 'font-mono' : headingFont === 'serif' ? 'font-serif' : 'font-sans'
                  }`}>
                  {chartTitle || activeChart.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono">Viewing {type.toUpperCase()} of {dataset.name}</p>
              </div>
              {legendVisible && (
                <div className="flex gap-4">
                  {getPaletteColors().map((col, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div style={{ backgroundColor: col }} className="w-2 h-2 rounded-full" />
                      <span className="text-[10px] font-mono font-bold text-slate-500">G{i + 1}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 flex flex-col relative">
              {isRendering && (
                <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 flex items-center justify-center z-20 backdrop-blur-sm rounded-xl">
                  <div className="flex flex-col items-center gap-3">
                    <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Generating {vizLibrary} Plot...</span>
                  </div>
                </div>
              )}

              {renderedImageUrl ? (
                <div className="flex-1 flex items-center justify-center p-4">
                  <img src={renderedImageUrl} alt="Backend Render" className="max-w-full max-h-full rounded-lg shadow-2xl" />
                </div>
              ) : (
                <ChartRenderer
                  config={{
                    ...activeChart,
                    type, xAxis, yAxis, aggregate, colorPalette, gridVisible,
                    legendVisible, legendPosition, showLabels, yAxisScale, primaryColor,
                    chartTitle, headingFont
                  }}
                  dataset={dataset}
                  height={400}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <AiChatbot onApplySuggestion={applyAiSuggestion} datasetColumns={dataset.columns} />
    </div>
  );
}
