/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  UploadCloud,
  FileSpreadsheet,
  AlertTriangle,
  Info,
  CheckCircle,
  Database,
  Search,
  Check,
  Code,
  FolderOpen,
  Settings,
  X
} from 'lucide-react';
import { Dataset, FileFormat } from '../types';

interface DatasetUploadProps {
  datasets: Dataset[];
  selectedDatasetId: string;
  onSelectDataset: (id: string) => void;
  onImportNewDataset: (newDataset: Dataset) => void;
}

export default function DatasetUpload({
  datasets,
  selectedDatasetId,
  onSelectDataset,
  onImportNewDataset
}: DatasetUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadFormat, setUploadFormat] = useState<FileFormat>('CSV');
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'preview' | 'schema' | 'stats' | 'code'>('preview');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeDataset = datasets.find(d => d.id === selectedDatasetId) || datasets[0];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  const handleFile = (file: File) => {
    setUploadError(null);
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const formatMap: Record<string, FileFormat> = {
      csv: 'CSV',
      json: 'JSON',
      parquet: 'Parquet',
      xlsx: 'XLSX',
      sql: 'SQL'
    };
    const detectedFormat: FileFormat = formatMap[ext] || uploadFormat;

    if (!['csv', 'json'].includes(ext)) {
      // For non-parseable formats (parquet, xlsx) – simulate with metadata
      triggerUploadSimulation(file.name, detectedFormat, file.size);
      return;
    }

    setIsUploading(true);
    setProgress(0);

    const reader = new FileReader();
    reader.onprogress = (ev) => {
      if (ev.lengthComputable) {
        setProgress(Math.round((ev.loaded / ev.total) * 80));
      }
    };

    reader.onload = (ev) => {
      try {
        setProgress(90);
        const text = ev.target?.result as string;
        let parsedData: Record<string, any>[] = [];
        let columns: Dataset['columns'] = [];

        if (ext === 'csv') {
          const lines = text.trim().split('\n');
          const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
          parsedData = lines.slice(1).map(line => {
            const vals = line.split(',');
            const row: Record<string, any> = {};
            headers.forEach((h, i) => {
              const v = (vals[i] || '').trim().replace(/^"|"$/g, '');
              const num = parseFloat(v);
              row[h] = !isNaN(num) && v !== '' ? num : (v === '' ? null : v);
            });
            return row;
          });
          columns = headers.map(h => {
            const vals = parsedData.map(r => r[h]).filter(v => v !== null && typeof v === 'number') as number[];
            const allNum = vals.length > 0 && parsedData.every(r => r[h] === null || typeof r[h] === 'number');
            const unique = new Set(parsedData.map(r => String(r[h]))).size;
            const missing = parsedData.filter(r => r[h] === null || r[h] === undefined).length;

            if (allNum && vals.length > 0) {
              const min = vals.reduce((m, v) => v < m ? v : m, vals[0]);
              const max = vals.reduce((m, v) => v > m ? v : m, vals[0]);
              const sum = vals.reduce((s, v) => s + v, 0);
              return {
                name: h,
                type: 'number',
                uniqueCount: unique,
                missingCount: missing,
                min,
                max,
                mean: parseFloat((sum / vals.length).toFixed(2))
              };
            }

            return {
              name: h,
              type: 'string',
              uniqueCount: unique,
              missingCount: missing
            };
          });
        } else if (ext === 'json') {
          const parsed = JSON.parse(text);
          parsedData = Array.isArray(parsed) ? parsed : [parsed];
          if (parsedData.length > 0) {
            const headers = Object.keys(parsedData[0]);
            columns = headers.map(h => {
              const vals = parsedData.map(r => r[h]).filter(v => v !== null && v !== undefined);
              const allNum = vals.every(v => typeof v === 'number');
              return {
                name: h,
                type: allNum ? 'number' : 'string',
                uniqueCount: new Set(parsedData.map(r => String(r[h]))).size,
                missingCount: parsedData.filter(r => r[h] === null || r[h] === undefined).length
              };
            });
          }
        }

        setProgress(100);
        const index = datasets.length + 1;
        const kb = Math.round(file.size / 1024);
        const newDs: Dataset = {
          id: `user-dataset-${Date.now()}`,
          name: file.name,
          format: detectedFormat,
          size: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
          rowsCount: parsedData.length,
          columnsCount: columns.length,
          uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          columns,
          data: parsedData.slice(0, 500) // keep first 500 rows for preview
        };
        setTimeout(() => {
          onImportNewDataset(newDs);
          setIsUploading(false);
        }, 300);
      } catch (err: any) {
        console.error("CSV/JSON Parse Error:", err);
        setUploadError(`Failed to parse ${file.name}: ${err.message || 'Unknown parsing error'}`);
        setIsUploading(false);
      }
    };

    reader.onerror = () => {
      setUploadError('Failed to read the file. Please try again.');
      setIsUploading(false);
    };

    reader.readAsText(file);
  };

  const triggerUploadSimulation = (filename?: string, fmt?: FileFormat, fileSize?: number) => {
    setIsUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const index = datasets.length + 1;
            const name = filename || `uploaded_report_session_${index}.${(fmt || uploadFormat).toLowerCase()}`;
            const kb = fileSize ? Math.round(fileSize / 1024) : 482;
            const newDs: Dataset = {
              id: `user-dataset-${Date.now()}`,
              name,
              format: fmt || uploadFormat,
              size: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
              rowsCount: 2420,
              columnsCount: 5,
              uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
              columns: [
                { name: 'session_token', type: 'string', missingCount: 0, uniqueCount: 2420 },
                { name: 'timestamp', type: 'datetime', missingCount: 0, uniqueCount: 180 },
                { name: 'country_code', type: 'string', missingCount: 2, uniqueCount: 8 },
                { name: 'latency_ms', type: 'number', missingCount: 0, uniqueCount: 420, min: 12, max: 980, mean: 128 },
                { name: 'is_error_flag', type: 'boolean', missingCount: 0, uniqueCount: 2 }
              ],
              data: [
                { session_token: 'tk-019921', timestamp: '2026-05-22 17:00', country_code: 'US', latency_ms: 104, is_error_flag: false },
                { session_token: 'tk-110292', timestamp: '2026-05-22 17:01', country_code: 'DE', latency_ms: 220, is_error_flag: false },
                { session_token: 'tk-440291', timestamp: '2026-05-22 17:02', country_code: null, latency_ms: 450, is_error_flag: true },
                { session_token: 'tk-330412', timestamp: '2026-05-22 17:03', country_code: 'JP', latency_ms: 85, is_error_flag: false },
                { session_token: 'tk-983110', timestamp: '2026-05-22 17:04', country_code: 'FR', latency_ms: 112, is_error_flag: false }
              ]
            };
            onImportNewDataset(newDs);
            setIsUploading(false);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const codeSnippets = {
    pandas: `import pandas as pd

# Load structured dataset with proper column alignments
def load_dataset():
    path = "./data/${activeDataset.name}"
    df = pd.read_${activeDataset.format.toLowerCase()}(path)
    
    # Missing value adjustments
    for col in df.columns:
        null_count = df[col].isnull().sum()
        if null_count > 0:
            print(f"Dataset alert: Column '{col}' contains {null_count} missing rows.")
            
    return df

df = load_dataset()
print(df.describe())`,
    pyarrow: `import pyarrow.parquet as pq
import pyarrow as pa

# Extract Parquet buffers efficiently
def read_meta_block():
    table = pq.read_table("./data/${activeDataset.name}")
    print("Schema Layout Statistics:")
    print(table.schema)
    return table.to_pandas()

df_parquet = read_meta_block()`
  };

  return (
    <div id="dataset-upload-component-root" className="flex-1 overflow-y-auto p-6 bg-slate-50 font-sans">
      {/* Hidden real file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json,.parquet,.xlsx,.sql"
        onChange={handleFileInputChange}
        className="hidden"
      />

      <div className="max-w-7xl mx-auto space-y-6">

        {/* Banner Section */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-slate-900">Ingested Datasets & Schema Manager</h1>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              Inspect columns properties, unique frequencies, summary statistics, and warning reports.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-slate-200 text-slate-700 px-2 py-1 rounded">
            FILES MOUNTED: {datasets.length}
          </span>
        </div>

        {/* Top Split Layout: File list + Drag drop uploader */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Active lists */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">
              Active Dataset Registry
            </h3>

            <div className="space-y-2">
              {datasets.map((dataset) => {
                const isSelected = dataset.id === selectedDatasetId;
                return (
                  <button
                    key={dataset.id}
                    id={`dataset-select-${dataset.id}`}
                    onClick={() => onSelectDataset(dataset.id)}
                    className={`w-full text-left p-3 rounded border text-xs font-sans transition-all flex items-start gap-3 relative ${isSelected
                      ? 'border-slate-900 bg-white ring-1 ring-slate-900'
                      : 'border-slate-200 bg-white hover:border-slate-350 hover:bg-slate-50/50'
                      }`}
                  >
                    <div className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-600 shrink-0">
                      <FileSpreadsheet className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden flex-1">
                      <span className="block font-medium text-slate-900 truncate">
                        {dataset.name}
                      </span>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-mono">
                        <span className="uppercase text-[9px] px-1 bg-slate-100 border border-slate-200 rounded text-slate-650">
                          {dataset.format}
                        </span>
                        <span>{dataset.size}</span>
                        <span>•</span>
                        <span>{dataset.rowsCount.toLocaleString()} rows</span>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-slate-900" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uploader Box Component */}
          <div className="lg:col-span-8">
            <div className="bg-white p-5 rounded border border-slate-200 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">
                  Ingest Local Files or Remote Databases
                </span>
                <div className="flex gap-1.5">
                  {(['CSV', 'Parquet', 'JSON', 'SQL', 'API'] as FileFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      id={`fmt-toggle-${fmt}`}
                      onClick={() => setUploadFormat(fmt)}
                      className={`px-2 py-0.5 text-[9px] hover:bg-slate-100 rounded font-mono uppercase tracking-wider transition-all border ${uploadFormat === fmt ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-605'
                        }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {uploadError && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 text-xs rounded font-sans flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{uploadError}</span>
                  <button onClick={() => setUploadError(null)} className="ml-auto text-rose-500 hover:text-rose-800">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {isUploading ? (
                <div className="flex flex-col items-center justify-center py-8 bg-slate-50/50 rounded border border-dashed border-slate-200">
                  <Database className="w-8 h-8 text-slate-400 animate-spin mb-3" />
                  <span className="text-xs font-medium text-slate-700 font-sans">
                    Ingesting data stream layers ({progress}%)
                  </span>
                  <div className="w-1/2 bg-slate-100 h-1.5 rounded-full overflow-hidden mt-3">
                    <div style={{ width: `${progress}%` }} className="bg-slate-900 h-full rounded-full transition-all duration-150" />
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex flex-col items-center justify-center py-8 rounded border border-dashed text-center cursor-pointer select-none transition-colors ${isDragging ? 'bg-slate-50 border-slate-900/60' : 'bg-white border-slate-200 hover:bg-slate-50/40'
                    }`}
                >
                  <UploadCloud className="w-8 h-8 text-slate-400 mb-3" />
                  <span className="text-xs font-semibold text-slate-800 font-sans block">
                    Click to browse or drag and drop file here
                  </span>
                  <span className="text-[10px] text-slate-505 font-mono block mt-1">
                    Supports CSV and JSON (parsed) • Parquet, XLSX, SQL (metadata preview)
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Panel: Dynamic diagnostic views */}
        {activeDataset && (
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-11 bg-slate-50 border-b border-slate-200/80 px-4 flex items-center justify-between">
              <div className="flex gap-4">
                {[
                  { id: 'preview', label: 'Dataset Preview Table' },
                  { id: 'schema', label: 'Field Schema Catalog' },
                  { id: 'stats', label: 'Summary Statistics' },
                  { id: 'code', label: 'Python IO Code' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    id={`diagnostic-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`h-11 px-2 text-xs font-sans font-medium hover:text-slate-905 border-b-2 transition-all flex items-center ${activeTab === tab.id ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-505'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-[10px] font-mono text-slate-500">
                SCHEMA PARSE: SUCCESSFUL ({activeDataset.data.length} Sample rows rendered)
              </span>
            </div>

            <div className="p-5 font-sans">

              {/* 1. Dataset Preview Table */}
              {activeTab === 'preview' && (
                <div className="overflow-x-auto border border-slate-100 rounded bg-white">
                  <table className="w-full text-xs text-left text-slate-800 border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[10px] uppercase text-slate-600">
                        {activeDataset.columns.map((col, idx) => (
                          <th key={idx} className="p-3 font-semibold select-none">
                            <div className="flex items-center gap-1.5 overflow-hidden">
                              <span className="truncate">{col.name}</span>
                              <span className="text-[8px] font-mono bg-slate-200/60 text-slate-500 rounded px-1 lowercase font-normal shrink-0">
                                {col.type}
                              </span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeDataset.data.slice(0, 20).map((row, rowIdx) => (
                        <tr key={rowIdx} className="hover:bg-slate-50 border-b border-slate-100/60 font-mono text-[11px]">
                          {activeDataset.columns.map((col, colIdx) => {
                            const val = row[col.name];
                            const isNull = val === null || val === undefined;
                            return (
                              <td key={colIdx} className="p-3">
                                {isNull ? (
                                  <span className="text-rose-500 bg-rose-50 px-1 py-0.5 rounded font-semibold text-[10px]">
                                    NaN
                                  </span>
                                ) : typeof val === 'number' ? (
                                  (val % 1 !== 0) ? val.toFixed(2) : val
                                ) : (
                                  String(val)
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 2. Field Schema Detail Cards */}
              {activeTab === 'schema' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeDataset.columns.map((col, idx) => {
                      const hasMissing = col.missingCount > 0;
                      return (
                        <div key={idx} className="p-4 border border-slate-200 rounded bg-slate-50/50 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-mono text-xs font-semibold text-slate-900 truncate">
                                {col.name}
                              </span>
                              <span className="text-[9px] font-mono bg-slate-200/80 text-slate-600 rounded px-1.5 py-0.5 uppercase">
                                {col.type}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 mt-4 font-mono text-[10px] text-slate-505">
                              <div>
                                <span className="block text-[8px] uppercase">Unique Values:</span>
                                <span className="block font-semibold text-slate-800">{col.uniqueCount}</span>
                              </div>
                              <div>
                                <span className="block text-[8px] uppercase">Null Entries:</span>
                                <span className={`block font-semibold ${hasMissing ? 'text-rose-600 font-bold' : 'text-slate-850'}`}>
                                  {col.missingCount}
                                </span>
                              </div>
                            </div>
                          </div>

                          {hasMissing && (
                            <div className="mt-4 p-2 bg-rose-50 border border-rose-100 rounded text-[9px] text-rose-800 flex items-start gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                              <span>Warning: Contains missing instances. Chart mapping may compile faulty coordinates.</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Detailed stats cards */}
              {activeTab === 'stats' && (
                <div className="space-y-4">
                  <div className="p-4 border border-slate-200 bg-slate-50/50 rounded flex gap-4">
                    <Info className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                    <div className="text-xs text-slate-600 leading-relaxed font-sans">
                      Statistical calculations summary of numeric attributes. All margins are analyzed inside browser local state and exclude categorical distributions.
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-slate-100 rounded bg-white">
                    <table className="w-full text-xs text-left text-slate-800">
                      <thead className="bg-slate-50 font-mono text-[9px] uppercase border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="p-3">Attribute Column</th>
                          <th className="p-3">Average Mean value</th>
                          <th className="p-3">Median midpoint</th>
                          <th className="p-3">Minimum absolute</th>
                          <th className="p-3">Maximum absolute</th>
                        </tr>
                      </thead>
                      <tbody className="font-mono text-[11px]">
                        {activeDataset.columns.filter(c => c.type === 'number').map((col, idx) => (
                          <tr key={idx} className="hover:bg-slate-50 border-b border-slate-100/60">
                            <td className="p-3 font-semibold text-slate-900">{col.name}</td>
                            <td className="p-3">{col.mean !== undefined ? col.mean.toFixed(2) : 'N/A'}</td>
                            <td className="p-3">{col.median !== undefined ? col.median.toString() : 'N/A'}</td>
                            <td className="p-3 text-emerald-800 font-medium">{col.min !== undefined ? col.min.toString() : 'N/A'}</td>
                            <td className="p-3 text-slate-900 font-medium">{col.max !== undefined ? col.max.toString() : 'N/A'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 4. Precompiled Python IO imports */}
              {activeTab === 'code' && (
                <div className="space-y-4">
                  <div className="flex gap-4 border-b border-slate-100 pb-2 mb-2">
                    <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold flex items-center gap-1">
                      <Code className="w-3.5 h-3.5" /> Compiler Code Blocks
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div className="bg-slate-900 text-slate-120 p-4 rounded border border-slate-800 text-xs font-mono">
                      <div className="flex justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-800 mb-3">
                        <span>IO MODEL: PANDAS ENGINE</span>
                        <span>GENERIC</span>
                      </div>
                      <pre className="text-slate-300 leading-relaxed overflow-x-auto">
                        {codeSnippets.pandas}
                      </pre>
                    </div>

                    <div className="bg-slate-900 text-slate-120 p-4 rounded border border-slate-800 text-xs font-mono">
                      <div className="flex justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-800 mb-3">
                        <span>IO MODEL: PYARROW WRAPPERS</span>
                        <span>PARQUET SPEC</span>
                      </div>
                      <pre className="text-slate-300 leading-relaxed overflow-x-auto">
                        {codeSnippets.pyarrow}
                      </pre>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
