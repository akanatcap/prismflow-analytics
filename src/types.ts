/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FileFormat = 'CSV' | 'XLSX' | 'JSON' | 'Parquet' | 'SQL' | 'API';

export interface ColumnMetadata {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'datetime';
  missingCount: number;
  uniqueCount: number;
  min?: number | string;
  max?: number | string;
  mean?: number;
  median?: number;
}

export interface Dataset {
  id: string;
  name: string;
  format: FileFormat;
  size: string;
  rowsCount: number;
  columnsCount: number;
  columns: ColumnMetadata[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>[];
  uploadedAt: string;
}

export type ChartType =
  | 'bar'
  | 'line'
  | 'area'
  | 'scatter'
  | 'pie'
  | 'heatmap'
  | 'histogram'
  | 'box'
  | 'map'
  | 'treemap'
  | 'sankey'
  | 'kpi'
  | 'table'
  | 'timeseries'
  | 'correlation';

export interface ChartConfig {
  id: string;
  name: string;
  datasetId: string;
  type: ChartType;
  xAxis: string;
  yAxis: string;
  colorBy?: string;
  sizeBy?: string;
  aggregate: 'none' | 'sum' | 'mean' | 'count' | 'min' | 'max';
  colorPalette: 'default' | 'ocean' | 'slate' | 'sunset' | 'emerald';
  gridVisible: boolean;
  legendVisible: boolean;
  animationEnabled: boolean;
  fontSize: 'sm' | 'base' | 'lg';
  vizLibrary?: 'recharts' | 'plotly' | 'seaborn' | 'matplotlib';
  legendPosition?: 'top' | 'bottom' | 'left' | 'right';
  showLabels?: boolean;
  yAxisScale?: 'linear' | 'log';
  primaryColor?: string;
  chartTitle?: string;
  chartBg?: string;
  headingFont?: 'inter' | 'mono' | 'serif';
  labelSize?: 'xs' | 'sm' | 'base';
  filterColumn?: string;
  filterValue?: string;
}

export interface Widget {
  id: string;
  title: string;
  type: 'chart' | 'kpi' | 'table' | 'filter' | 'text';
  chartId?: string; // Linked chart
  kpiMetric?: string;
  kpiLabel?: string;
  kpiSubtext?: string;
  tableHeaders?: string[];
  filterColumn?: string;
  textMarkdown?: string;
  // Dashboard layout parameters
  gridPosition: {
    w: number; // grid columns width (max 12)
    h: number; // grid rows height
  };
}

export interface Dashboard {
  id: string;
  name: string;
  description: string;
  widgets: Widget[];
  createdAt: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  timestamp: string;
}

export interface VersionHistory {
  id: string;
  author: string;
  description: string;
  timestamp: string;
  hash: string;
}

export interface IntegrationsState {
  pandas: boolean;
  numpy: boolean;
  plotly: boolean;
  matplotlib: boolean;
  seaborn: boolean;
  scikitLearn: boolean;
  streamlit: boolean;
  dash: boolean;
  shiny: boolean;
}
