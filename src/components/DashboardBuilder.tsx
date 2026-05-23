/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Grid,
  Filter,
  Maximize2,
  Trash2,
  CheckCircle,
  Plus,
  Monitor,
  Tablet,
  Smartphone,
  ChevronDown,
  Layout,
  LayoutGrid,
  TrendingDown,
  FileSpreadsheet,
  Settings
} from 'lucide-react';
import { Dashboard, Widget, ChartConfig, Dataset } from '../types';
import ChartRenderer from './ChartRenderer';
import { BarChart4 } from 'lucide-react';

interface DashboardBuilderProps {
  dashboards: Dashboard[];
  charts: ChartConfig[];
  datasets: Dataset[];
  selectedDashboardId: string;
  onSelectDashboard: (id: string) => void;
  onUpdateDashboardWidgets: (id: string, updatedWidgets: Widget[]) => void;
  onDuplicateDashboard: (id: string) => void;
}

export default function DashboardBuilder({
  dashboards,
  charts,
  datasets,
  selectedDashboardId,
  onSelectDashboard,
  onUpdateDashboardWidgets,
  onDuplicateDashboard
}: DashboardBuilderProps) {
  const activeDashboard = dashboards.find(d => d.id === selectedDashboardId) || dashboards[0];
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [globalRegionFilter, setGlobalRegionFilter] = useState<'all' | 'East' | 'West' | 'South' | 'North'>('all');

  // Interactive toggle widget width (col span: 4, 6, 12)
  const handleWidgetResize = (widgetId: string, action: 'expand' | 'shrink') => {
    const updated = activeDashboard.widgets.map((widget) => {
      if (widget.id === widgetId) {
        let currentW = widget.gridPosition.w;
        if (action === 'expand') {
          currentW = currentW === 4 ? 6 : 12;
        } else {
          currentW = currentW === 12 ? 6 : 4;
        }
        return {
          ...widget,
          gridPosition: { ...widget.gridPosition, w: currentW }
        };
      }
      return widget;
    });
    onUpdateDashboardWidgets(activeDashboard.id, updated);
  };

  // Delete widget block
  const handleWidgetRemove = (widgetId: string) => {
    const updated = activeDashboard.widgets.filter((w) => w.id !== widgetId);
    onUpdateDashboardWidgets(activeDashboard.id, updated);
  };

  // Add new metrics widget block
  const handleAddNewWidget = (type: 'kpi' | 'table' | 'chart', chartId?: string) => {
    const nextIdx = activeDashboard.widgets.length + 1;
    let newWidget: Widget;

    if (type === 'kpi') {
      newWidget = {
        id: `widget-new-kpi-${nextIdx}`,
        title: 'Realtime Latency standard',
        type: 'kpi',
        kpiMetric: '14 ms',
        kpiLabel: 'Calculated Sandbox latency speed',
        kpiSubtext: 'Below threshold boundaries limit',
        gridPosition: { w: 4, h: 2 }
      };
    } else if (type === 'table') {
      newWidget = {
        id: `widget-new-tbl-${nextIdx}`,
        title: 'Aggregated Country profiles',
        type: 'table',
        tableHeaders: ['signup_country', 'age', 'membership_tier', 'total_spend'],
        gridPosition: { w: 12, h: 3 }
      };
    } else {
      newWidget = {
        id: `widget-new-chart-${nextIdx}`,
        title: charts.find(c => c.id === chartId)?.name || 'Linked Visualization',
        type: 'chart',
        chartId: chartId,
        gridPosition: { w: 6, h: 4 }
      };
    }
    onUpdateDashboardWidgets(activeDashboard.id, [...activeDashboard.widgets, newWidget]);
  };

  // Apply responsive device scale width rules
  const getDeviceWidth = () => {
    switch (deviceMode) {
      case 'mobile':
        return 'max-w-[420px] shadow-2xl';
      case 'tablet':
        return 'max-w-[768px] shadow-lg';
      default:
        return 'w-full';
    }
  };

  // Region filtering factor adjustments
  const adjustValueForRegion = (val: string, label: string) => {
    if (globalRegionFilter === 'all') return val;
    // Simulate interactive filtering scale shifts
    if (label.includes('Revenue') || label.includes('Spend')) {
      const modifier = globalRegionFilter === 'East' ? 0.35 : globalRegionFilter === 'West' ? 0.30 : globalRegionFilter === 'South' ? 0.15 : 0.20;
      const originalNum = parseFloat(val.replace(/[$,]/g, ''));
      return '$' + (originalNum * modifier).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (label.includes('Quantity') || label.includes('Basket')) {
      return globalRegionFilter === 'East' ? '3.4 items' : '4.1 items';
    }
    return val;
  };

  return (
    <div id="dashboard-builder-component-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans flex flex-col justify-between">
      <div className="max-w-7xl mx-auto w-full space-y-6">

        {/* Secondary Title Navigation bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 gap-4">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Dashboard Layout Constructor</h1>
            <p className="text-xs text-slate-505 font-sans mt-0.5">
              Refinement workspace for multi-widget grids, live filters, and custom device preview constraints.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Template Selector dropdown */}
            <div className="flex gap-1.5 font-mono text-xs">
              {dashboards.map((dash) => (
                <button
                  key={dash.id}
                  id={`dashboard-layout-tab-${dash.id}`}
                  onClick={() => onSelectDashboard(dash.id)}
                  className={`px-3 py-1.5 rounded border transition-colors ${dash.id === selectedDashboardId
                    ? 'bg-slate-905 border-slate-900 text-white font-medium'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                >
                  {dash.name.split(' ')[0]} Frame
                </button>
              ))}
              <button
                id="duplicate-dashboard-btn"
                onClick={() => onDuplicateDashboard(activeDashboard.id)}
                className="px-3 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors flex items-center gap-1.5"
                title="Clone current viewport setup"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="font-sans uppercase text-[10px] font-bold">Clone</span>
              </button>
            </div>
          </div>
        </div>

        {/* Global Toolbar Controls: Device toggler, Filters selector & custom widget launchers */}
        <div className="bg-white p-4 border border-slate-200 rounded shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">

          {/* 1. Global filter triggers */}
          <div className="flex items-center gap-3 w-full sm:w-auto text-xs">
            <div className="flex items-center gap-1.5 font-sans font-semibold text-slate-800 shrink-0">
              <Filter className="w-4 h-4 text-slate-500" />
              <span>Global Dimension Filter</span>
            </div>
            <select
              id="global-region-select"
              value={globalRegionFilter}
              onChange={(e) => setGlobalRegionFilter(e.target.value as typeof globalRegionFilter)}
              className="px-2 py-1 border border-slate-200 rounded font-mono text-xs focus:outline-none focus:border-slate-800 bg-slate-50/60"
            >
              <option value="all">DF matches ALL Regions</option>
              <option value="East">Region == "East"</option>
              <option value="West">Region == "West"</option>
              <option value="South">Region == "South"</option>
              <option value="North">Region == "North"</option>
            </select>
          </div>

          {/* 2. Device preview constraints buttons */}
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded border border-slate-200">
            {[
              { mode: 'desktop', icon: <Monitor className="w-3.5 h-3.5" />, tip: 'Full Desktop Grid (100% width)' },
              { mode: 'tablet', icon: <Smartphone className="w-3.5 h-3.5 rotate-90" />, tip: 'Responsive Tablet (768px Width)' },
              { mode: 'mobile', icon: <Smartphone className="w-3.5 h-3.5" />, tip: 'Smartphone Frame (420px Width)' }
            ].map((dev) => (
              <button
                key={dev.mode}
                id={`device-toggle-${dev.mode}`}
                onClick={() => setDeviceMode(dev.mode as typeof deviceMode)}
                className={`p-1.5 rounded transition-colors ${deviceMode === dev.mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                title={dev.tip}
              >
                {dev.icon}
              </button>
            ))}
          </div>

          {/* 3. New Widget Launch triggers */}
          <div className="flex gap-2">
            <button
              id="add-widget-kpi"
              onClick={() => handleAddNewWidget('kpi')}
              className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs rounded border border-slate-200 flex items-center gap-1 shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>KPI Metric</span>
            </button>
            <button
              id="add-widget-chart"
              onClick={() => {
                if (charts.length > 0) {
                  handleAddNewWidget('chart', charts[0].id);
                } else {
                  alert("Please create a chart in the Workspace first!");
                }
              }}
              className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs rounded border border-slate-200 flex items-center gap-1 shadow-sm transition-colors"
            >
              <BarChart4 className="w-3.5 h-3.5" />
              <span>Linked Chart</span>
            </button>
            <button
              id="add-widget-tbl"
              onClick={() => handleAddNewWidget('table')}
              className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs rounded border border-slate-200 flex items-center gap-1 shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Data Grid Table</span>
            </button>
          </div>
        </div>

        {/* Dynamic Width Preview boundaries */}
        <div className="flex justify-center transition-all duration-300">
          <div className={`${getDeviceWidth()} w-full transition-all duration-300`}>

            {/* Actual dynamic CSS grid mimicking dashboard grids */}
            <div className="grid grid-cols-12 gap-5">

              {activeDashboard.widgets.map((widget) => {
                // Determine Tailwind grid width classes based on gridPosition width (4 -> span-4, 6 -> span-6, 12 -> span-12)
                const gridSpanClass =
                  widget.gridPosition.w === 4
                    ? 'col-span-12 md:col-span-4'
                    : widget.gridPosition.w === 6
                      ? 'col-span-12 md:col-span-6'
                      : 'col-span-12';

                return (
                  <div
                    key={widget.id}
                    id={`widget-box-${widget.id}`}
                    className={`${gridSpanClass} bg-white border border-slate-200 rounded p-5 shadow-sm flex flex-col justify-between tracking-normal group relative min-h-[140px] transition-all`}
                  >
                    {/* Widget header controls */}
                    <div className="flex justify-between items-start mb-2.5">
                      <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider font-semibold truncate flex-1">
                        {widget.title}
                      </span>

                      {/* Controls overlay */}
                      <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleWidgetResize(widget.id, 'shrink')}
                          disabled={widget.gridPosition.w <= 4}
                          className="text-[9px] font-mono text-slate-500 hover:text-slate-900 border border-slate-200 px-1 py-0.5 rounded disabled:opacity-50"
                          title="Reduce layout column width size"
                        >
                          -w
                        </button>
                        <button
                          onClick={() => handleWidgetResize(widget.id, 'expand')}
                          disabled={widget.gridPosition.w >= 12}
                          className="text-[9px] font-mono text-slate-500 hover:text-slate-900 border border-slate-200 px-1 py-0.5 rounded disabled:opacity-50"
                          title="Increase layout column width size"
                        >
                          +w
                        </button>
                        <button
                          onClick={() => handleWidgetRemove(widget.id)}
                          className="text-slate-400 hover:text-rose-600 border border-slate-250 p-0.5 rounded"
                          title="Delete metric widget block"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Rendering dynamic widget type styles */}
                    <div className="py-2 flex-1">
                      {/* Type 1: KPI Counter */}
                      {widget.type === 'kpi' && widget.kpiMetric && (
                        <div className="space-y-1">
                          <span className="text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight block">
                            {adjustValueForRegion(widget.kpiMetric, widget.title)}
                          </span>
                          <span className="block text-[10px] text-slate-500 font-sans mt-1">
                            {widget.kpiLabel}
                          </span>
                          {widget.kpiSubtext && (
                            <span className="block text-[9px] text-slate-405 font-mono">
                              {widget.kpiSubtext}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Type 2: Table layout records preview */}
                      {widget.type === 'table' && widget.tableHeaders && (
                        <div className="overflow-x-auto border border-slate-100 rounded mt-1.5 bg-slate-50/50">
                          <table className="w-full text-left text-[10px] border-collapse font-mono">
                            <thead>
                              <tr className="bg-slate-100 border-b border-slate-200 text-slate-600">
                                {widget.tableHeaders.map((hdr, idx) => (
                                  <th key={idx} className="p-1 px-2.5 font-semibold text-[9px] uppercase">
                                    {hdr}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { col1: 'usr-98124', col2: 'North America', col3: 'Pro Plan', col4: '$299.00' },
                                { col1: 'usr-76211', col2: 'Europe West', col3: 'Enterprise', col4: '$1,199.00' },
                                { col1: 'usr-11048', col2: 'Canada Central', col3: 'Free tier', col4: '$0.00' }
                              ].map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-white hover:bg-slate-100">
                                  <td className="p-1 px-2.5 text-slate-800 font-semibold">{row.col1}</td>
                                  <td className="p-1 px-2.5 text-slate-600">{row.col2}</td>
                                  <td className="p-1 px-2.5 text-slate-650">{row.col3}</td>
                                  <td className="p-1 px-2.5 font-medium text-slate-900">
                                    {adjustValueForRegion(row.col4, 'Spend')}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Type 3: Linked Chart */}
                      {widget.type === 'chart' && widget.chartId && (
                        <div className="flex-1 min-h-[200px]">
                          {(() => {
                            const chartConfig = charts.find(c => c.id === widget.chartId);
                            const dataset = datasets.find(d => d.id === chartConfig?.datasetId);
                            if (chartConfig && dataset) {
                              return (
                                <ChartRenderer
                                  config={chartConfig}
                                  dataset={dataset}
                                  height="100%"
                                />
                              );
                            }
                            return (
                              <div className="flex flex-col items-center justify-center py-4 bg-slate-50/50 border border-dashed border-slate-100 rounded h-full">
                                <LayoutGrid className="w-6 h-6 text-slate-400 animate-pulse mb-1.5" />
                                <span className="text-[10px] font-sans text-slate-500 font-medium">Chart Config Missing</span>
                                <span className="text-[8px] font-mono text-slate-400 mt-0.5 uppercase">ID: {widget.chartId}</span>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex justify-between text-[9px] font-mono text-slate-400">
                      <span>WIDGET CAPACITY: span-{widget.gridPosition.w}</span>
                      <span>GRID SYSTEM COMPLIANT</span>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
