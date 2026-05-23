import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis,
    Legend, AreaChart, Area, LabelList
} from 'recharts';
import { Dataset, ChartConfig, ChartType } from '../types';

interface ChartRendererProps {
    config: ChartConfig;
    dataset: Dataset;
    height?: number | string;
}

export default function ChartRenderer({ config, dataset, height = 400 }: ChartRendererProps) {
    if (!dataset || !dataset.data) return null;

    const {
        type, xAxis, yAxis, aggregate, colorPalette, gridVisible,
        legendVisible, legendPosition, showLabels, yAxisScale, primaryColor,
        chartTitle, headingFont
    } = config;

    const getPaletteColors = () => {
        switch (colorPalette) {
            case 'ocean': return ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd'];
            case 'slate': return ['#475569', '#64748b', '#94a3b8', '#cbd5e1'];
            case 'sunset': return ['#ea580c', '#f97316', '#fb923c', '#ffedd5'];
            case 'emerald': return ['#059669', '#10b981', '#34d399', '#a7f3d0'];
            default: return ['#2563eb', '#3b82f6', '#60a5fa', '#bfdbfe'];
        }
    };

    const getProcessedData = (): any[] => {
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

            return aggregated.slice(0, 8);
        } else if (type === 'scatter') {
            return dataset.data.slice(0, 50).map((row, idx) => ({
                cx: parseFloat(row[xAxis]) || 0,
                cy: parseFloat(row[yAxis]) || 0,
                label: `Pt ${idx}`
            }));
        } else if (type === 'line') {
            return dataset.data.slice(0, 20).map(row => ({
                label: String(row[xAxis]).substring(0, 10),
                value: parseFloat(row[yAxis]) || 0
            }));
        }
        return [];
    };

    const data = getProcessedData();
    const colors = getPaletteColors();

    const legendProps: any = legendVisible ? {
        verticalAlign: legendPosition === 'top' || legendPosition === 'bottom' ? legendPosition : 'middle',
        align: legendPosition === 'left' || legendPosition === 'right' ? legendPosition : 'center',
        layout: legendPosition === 'left' || legendPosition === 'right' ? 'vertical' : 'horizontal',
        wrapperStyle: { fontSize: '10px', textTransform: 'uppercase', padding: '10px' }
    } : null;

    const renderChart = () => {
        switch (type) {
            case 'bar':
            case 'histogram':
                return (
                    <BarChart data={data}>
                        {gridVisible && <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />}
                        <XAxis dataKey="label" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis fontSize={10} axisLine={false} tickLine={false} scale={yAxisScale as any} domain={['auto', 'auto']} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                        {legendVisible && <Legend {...legendProps} />}
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {showLabels && <LabelList dataKey="value" position="top" fontSize={10} fill="#64748b" />}
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={primaryColor || colors[index % colors.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                );
            case 'line':
                return (
                    <LineChart data={data}>
                        {gridVisible && <CartesianGrid strokeDasharray="3 3" opacity={0.1} />}
                        <XAxis dataKey="label" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis fontSize={10} axisLine={false} tickLine={false} scale={yAxisScale as any} domain={['auto', 'auto']} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                        {legendVisible && <Legend {...legendProps} />}
                        <Line type="monotone" dataKey="value" stroke={primaryColor || colors[0]} strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }}>
                            {showLabels && <LabelList dataKey="value" position="top" fontSize={10} fill="#64748b" />}
                        </Line>
                    </LineChart>
                );
            case 'area':
                return (
                    <AreaChart data={data}>
                        {gridVisible && <CartesianGrid strokeDasharray="3 3" opacity={0.1} />}
                        <XAxis dataKey="label" fontSize={10} />
                        <YAxis fontSize={10} scale={yAxisScale as any} />
                        <Tooltip />
                        {legendVisible && <Legend {...legendProps} />}
                        <Area type="monotone" dataKey="value" stroke={primaryColor || colors[0]} fill={primaryColor || colors[0]} fillOpacity={0.3}>
                            {showLabels && <LabelList dataKey="value" position="top" fontSize={10} />}
                        </Area>
                    </AreaChart>
                );
            case 'pie':
                return (
                    <PieChart>
                        <Pie data={data} dataKey="value" nameKey="label" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5}>
                            {showLabels && <LabelList dataKey="value" position="outside" fontSize={10} />}
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        {legendVisible && <Legend {...legendProps} />}
                    </PieChart>
                );
            case 'scatter':
                return (
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                        <XAxis dataKey="cx" name={xAxis} fontSize={10} />
                        <YAxis dataKey="cy" name={yAxis} fontSize={10} scale={yAxisScale as any} />
                        <ZAxis range={[60, 400]} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        {legendVisible && <Legend {...legendProps} />}
                        <Scatter name="Data Points" data={data} fill={primaryColor || colors[0]} />
                    </ScatterChart>
                );
            default:
                return (
                    <div className="flex items-center justify-center h-full text-slate-400 text-[10px] italic">
                        Visual rendering for {type.toUpperCase()} pending engine mapping
                    </div>
                );
        }
    };

    return (
        <div style={{ width: '100%', height }}>
            <ResponsiveContainer width="100%" height="100%">
                {renderChart()}
            </ResponsiveContainer>
        </div>
    );
}
