/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dataset, ChartConfig, Dashboard } from './types';

export const mockDatasets: Dataset[] = [
  {
    id: 'ecom-sales-1',
    name: 'ecommerce_sales_2026.csv',
    format: 'CSV',
    size: '1.4 MB',
    rowsCount: 15420,
    columnsCount: 9,
    uploadedAt: '2026-05-22 10:14',
    columns: [
      { name: 'order_id', type: 'string', missingCount: 0, uniqueCount: 15420 },
      { name: 'order_date', type: 'datetime', missingCount: 0, uniqueCount: 365, min: '2026-01-01', max: '2026-12-31' },
      { name: 'category', type: 'string', missingCount: 0, uniqueCount: 4 },
      { name: 'sales', type: 'number', missingCount: 0, uniqueCount: 843, min: 4.8, max: 2450.0, mean: 229.8, median: 110.5 },
      { name: 'quantity', type: 'number', missingCount: 0, uniqueCount: 10, min: 1, max: 14, mean: 3.8 },
      { name: 'discount', type: 'number', missingCount: 0, uniqueCount: 5, min: 0.0, max: 0.8, mean: 0.15 },
      { name: 'profit', type: 'number', missingCount: 0, uniqueCount: 1120, min: -1200.5, max: 850.0, mean: 28.6 },
      { name: 'region', type: 'string', missingCount: 0, uniqueCount: 4 },
      { name: 'customer_satisfaction', type: 'number', missingCount: 12, uniqueCount: 5, min: 1.0, max: 5.0, mean: 4.2 },
    ],
    data: [
      { order_id: 'CA-2026-152156', order_date: '2026-11-08', category: 'Technology', sales: 731.94, quantity: 3, discount: 0.0, profit: 219.58, region: 'East', customer_satisfaction: 5 },
      { order_id: 'CA-2026-138688', order_date: '2026-06-12', category: 'Office Supplies', sales: 14.62, quantity: 2, discount: 0.0, profit: 6.87, region: 'West', customer_satisfaction: 4 },
      { order_id: 'US-2026-108966', order_date: '2026-10-11', category: 'Furniture', sales: 957.57, quantity: 5, discount: 0.45, profit: -383.03, region: 'South', customer_satisfaction: 3 },
      { order_id: 'CA-2026-115812', order_date: '2026-06-09', category: 'Technology', sales: 48.86, quantity: 7, discount: 0.2, profit: 14.17, region: 'East', customer_satisfaction: null },
      { order_id: 'CA-2026-114412', order_date: '2026-04-15', category: 'Furniture', sales: 213.12, quantity: 3, discount: 0.0, profit: 54.34, region: 'North', customer_satisfaction: 5 },
      { order_id: 'CA-2026-125032', order_date: '2026-08-20', category: 'Office Supplies', sales: 18.50, quantity: 2, discount: 0.0, profit: 8.51, region: 'West', customer_satisfaction: 4 },
      { order_id: 'US-2026-101343', order_date: '2026-07-03', category: 'Technology', sales: 685.34, quantity: 6, discount: 0.2, profit: 137.07, region: 'South', customer_satisfaction: null },
      { order_id: 'CA-2026-112348', order_date: '2026-05-18', category: 'Furniture', sales: 341.96, quantity: 5, discount: 0.1, profit: 85.49, region: 'West', customer_satisfaction: 5 },
    ]
  },
  {
    id: 'telemetry-2',
    name: 'server_telemetry_metrics.parquet',
    format: 'Parquet',
    size: '4.8 MB',
    rowsCount: 144000,
    columnsCount: 7,
    uploadedAt: '2026-05-21 16:45',
    columns: [
      { name: 'timestamp', type: 'datetime', missingCount: 0, uniqueCount: 14400, min: '2026-05-20 00:00', max: '2026-05-21 00:00' },
      { name: 'server_id', type: 'string', missingCount: 0, uniqueCount: 10 },
      { name: 'cpu_utilization', type: 'number', missingCount: 0, uniqueCount: 1200, min: 0.02, max: 0.99, mean: 0.42, median: 0.38 },
      { name: 'memory_usage', type: 'number', missingCount: 0, uniqueCount: 890, min: 0.15, max: 0.92, mean: 0.58, median: 0.60 },
      { name: 'disk_io', type: 'number', missingCount: 8, uniqueCount: 13000, min: 0.0, max: 540.2, mean: 45.3 },
      { name: 'request_count', type: 'number', missingCount: 0, uniqueCount: 400, min: 0, max: 2450, mean: 420 },
      { name: 'status_code', type: 'number', missingCount: 0, uniqueCount: 5, min: 200, max: 503 },
    ],
    data: [
      { timestamp: '2026-05-20 00:00', server_id: 'node-us-01', cpu_utilization: 0.32, memory_usage: 0.51, disk_io: 12.5, request_count: 320, status_code: 200 },
      { timestamp: '2026-05-20 00:01', server_id: 'node-us-01', cpu_utilization: 0.45, memory_usage: 0.53, disk_io: 22.8, request_count: 480, status_code: 200 },
      { timestamp: '2026-05-20 00:02', server_id: 'node-us-01', cpu_utilization: 0.78, memory_usage: 0.62, disk_io: null, request_count: 1200, status_code: 500 },
      { timestamp: '2026-05-20 00:00', server_id: 'node-eu-02', cpu_utilization: 0.18, memory_usage: 0.44, disk_io: 5.1, request_count: 150, status_code: 200 },
      { timestamp: '2026-05-20 00:01', server_id: 'node-eu-02', cpu_utilization: 0.22, memory_usage: 0.44, disk_io: 4.8, request_count: 180, status_code: 200 },
      { timestamp: '2026-05-20 00:02', server_id: 'node-eu-02', cpu_utilization: 0.89, memory_usage: 0.78, disk_io: 110.4, request_count: 1450, status_code: 200 },
    ]
  },
  {
    id: 'demographics-3',
    name: 'active_subscribers.json',
    format: 'JSON',
    size: '820 KB',
    rowsCount: 4200,
    columnsCount: 6,
    uploadedAt: '2026-05-22 14:02',
    columns: [
      { name: 'user_id', type: 'string', missingCount: 0, uniqueCount: 4200 },
      { name: 'signup_country', type: 'string', missingCount: 0, uniqueCount: 15 },
      { name: 'age', type: 'number', missingCount: 0, uniqueCount: 65, min: 18, max: 82, mean: 34.2, median: 31 },
      { name: 'membership_tier', type: 'string', missingCount: 0, uniqueCount: 3 },
      { name: 'referral_source', type: 'string', missingCount: 142, uniqueCount: 6 },
      { name: 'total_spend', type: 'number', missingCount: 0, uniqueCount: 380, min: 0.0, max: 1450.0, mean: 224.5, median: 149.0 },
    ],
    data: [
      { user_id: 'usr-98124', signup_country: 'United States', age: 29, membership_tier: 'Pro', referral_source: 'Google Search', total_spend: 299.00 },
      { user_id: 'usr-76211', signup_country: 'Germany', age: 42, membership_tier: 'Enterprise', referral_source: 'Direct', total_spend: 1199.00 },
      { user_id: 'usr-11048', signup_country: 'Canada', age: 21, membership_tier: 'Free', referral_source: null, total_spend: 0.00 },
      { user_id: 'usr-66042', signup_country: 'United Kingdom', age: 36, membership_tier: 'Pro', referral_source: 'LinkedIn', total_spend: 449.00 },
      { user_id: 'usr-55421', signup_country: 'Japan', age: 50, membership_tier: 'Enterprise', referral_source: 'Sales Referral', total_spend: 1450.00 },
      { user_id: 'usr-87311', signup_country: 'France', age: 31, membership_tier: 'Free', referral_source: 'YCombinator', total_spend: 0.00 },
    ]
  }
];

export const prebuiltCharts: ChartConfig[] = [
  {
    id: 'chart-ecom-1',
    name: 'Sales and Profit by Category',
    datasetId: 'ecom-sales-1',
    type: 'bar',
    xAxis: 'category',
    yAxis: 'sales',
    colorBy: 'category',
    aggregate: 'sum',
    colorPalette: 'slate',
    gridVisible: true,
    legendVisible: false,
    animationEnabled: true,
    fontSize: 'base'
  },
  {
    id: 'chart-ecom-2',
    name: 'Customer Satisfaction Profile',
    datasetId: 'ecom-sales-1',
    type: 'pie',
    xAxis: 'customer_satisfaction',
    yAxis: 'quantity',
    colorBy: 'customer_satisfaction',
    aggregate: 'count',
    colorPalette: 'default',
    gridVisible: false,
    legendVisible: true,
    animationEnabled: true,
    fontSize: 'base'
  },
  {
    id: 'chart-tele-1',
    name: 'CPU vs Memory Host Dynamics',
    datasetId: 'telemetry-2',
    type: 'scatter',
    xAxis: 'cpu_utilization',
    yAxis: 'memory_usage',
    colorBy: 'server_id',
    aggregate: 'none',
    colorPalette: 'ocean',
    gridVisible: true,
    legendVisible: true,
    animationEnabled: true,
    fontSize: 'base'
  },
  {
    id: 'chart-demo-1',
    name: 'Country Enrollment Share',
    datasetId: 'demographics-3',
    type: 'bar',
    xAxis: 'signup_country',
    yAxis: 'total_spend',
    colorBy: 'membership_tier',
    aggregate: 'sum',
    colorPalette: 'sunset',
    gridVisible: true,
    legendVisible: true,
    animationEnabled: true,
    fontSize: 'base'
  }
];

export const mockDashboards: Dashboard[] = [
  {
    id: 'dash-sales-summary',
    name: 'Executive Sales & Operations Overview',
    description: 'Track key performance metrics, regional sales profiles, and customer satisfaction logs in real-time.',
    createdAt: '2026-05-22 11:20',
    widgets: [
      {
        id: 'widget-kpi-1',
        title: 'Gross Enterprise Revenue',
        type: 'kpi',
        kpiMetric: '$248,320.00',
        kpiLabel: 'Sales Volume YTD',
        kpiSubtext: '+14.2% relative to previous fiscal cycle',
        gridPosition: { w: 4, h: 2 }
      },
      {
        id: 'widget-kpi-2',
        title: 'Average Order Basket Size',
        type: 'kpi',
        kpiMetric: '3.8 items',
        kpiLabel: 'Quantities per Checkout',
        kpiSubtext: 'Stable margin, high retention',
        gridPosition: { w: 4, h: 2 }
      },
      {
        id: 'widget-kpi-3',
        title: 'Customer Satisfaction Score',
        type: 'kpi',
        kpiMetric: '4.20 / 5.0',
        kpiLabel: 'NPS Equivalent Survey Rating',
        kpiSubtext: 'Based on 15,408 operational logs',
        gridPosition: { w: 4, h: 2 }
      },
      {
        id: 'widget-chart-1',
        title: 'Operational Earnings vs Categories',
        type: 'chart',
        chartId: 'chart-ecom-1',
        gridPosition: { w: 6, h: 4 }
      },
      {
        id: 'widget-chart-2',
        title: 'NPS Tier Distribution Share',
        type: 'chart',
        chartId: 'chart-ecom-2',
        gridPosition: { w: 6, h: 4 }
      },
      {
        id: 'widget-table-1',
        title: 'Recent Transactions Audit Feed',
        type: 'table',
        tableHeaders: ['order_id', 'order_date', 'category', 'sales', 'profit', 'region'],
        gridPosition: { w: 12, h: 3 }
      }
    ]
  },
  {
    id: 'dash-telemetry',
    name: 'Node Telemetry and Realtime Profiler',
    description: 'Monitor cloud node indicators, server disk metrics, and HTTP load dynamics.',
    createdAt: '2026-05-21 17:30',
    widgets: [
      {
        id: 'widget-kpi-tele-1',
        title: 'Average Fleet CPU Usage',
        type: 'kpi',
        kpiMetric: '42.0%',
        kpiLabel: 'Standard CPU load across cluster',
        kpiSubtext: 'Under provisioning threshold',
        gridPosition: { w: 6, h: 2 }
      },
      {
        id: 'widget-kpi-tele-2',
        title: 'Request Response Rate',
        type: 'kpi',
        kpiMetric: '420 req/s',
        kpiLabel: 'HTTP Request Peak Traffic',
        kpiSubtext: 'Average latency 42ms',
        gridPosition: { w: 6, h: 2 }
      },
      {
        id: 'widget-chart-tele-1',
        title: 'Host Cloud Metrics Grid',
        type: 'chart',
        chartId: 'chart-tele-1',
        gridPosition: { w: 12, h: 4 }
      }
    ]
  }
];

export const mockTemplates = [
  {
    id: 'temp-1',
    name: 'SaaS Expansion Analytics',
    category: 'Product & Growth',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
    desc: 'Deep dive into signup pools, regional growth weights, trial success rates, and tier progressions.',
    creator: 'PrismFlow Core Team',
    downloads: 1240
  },
  {
    id: 'temp-2',
    name: 'Hardware telemetry Monitor',
    category: 'Engineering & DevOps',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
    desc: 'Cluster health diagnostic dashboards tracking system bounds, logs, active pings, and storage pools.',
    creator: 'SRE Guild',
    downloads: 852
  },
  {
    id: 'temp-3',
    name: 'FinTech Ledger Reconciliation',
    category: 'Finance & Payments',
    img: 'https://images.unsplash.com/photo-1543286386-713b89a0a353?auto=format&fit=crop&w=400&q=80',
    desc: 'Verify margin structures, customer orders, region payouts, card discounts, and bank statements.',
    creator: 'Audit Partners LLC',
    downloads: 512
  },
  {
    id: 'temp-4',
    name: 'E-commerce Basket & Funnel',
    category: 'Product & Growth',
    img: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80',
    desc: 'Track transaction items count, customer review feedback scores, conversion, and cart abandon indices.',
    creator: 'Commerce Labs',
    downloads: 1980
  }
];

export const shortcuts = [
  { action: 'Search Commands', keys: 'Ctrl + K' },
  { action: 'Upload New Dataset', keys: 'Ctrl + U' },
  { action: 'Toggle Sidebar Orientation', keys: 'Ctrl + B' },
  { action: 'Create Quick Visualization', keys: 'Ctrl + N' },
  { action: 'Toggle Theme Preview', keys: 'Ctrl + T' },
  { action: 'Export Configuration Code', keys: 'Ctrl + E' }
];

export const versionControlLog: { id: string, author: string, description: string, timestamp: string, hash: string }[] = [
  { id: 'v-1', author: 'Alex Rivera (Staff Analyst)', description: 'Updated E-commerce satisfaction missing values filter logic.', timestamp: '22 May, 16:15', hash: 'e2a89c1' },
  { id: 'v-2', author: 'Morgan Tyler (SRE Manager)', description: 'Imported cluster parquet server logs representation.', timestamp: '21 May, 15:30', hash: 'bfa9230' },
  { id: 'v-3', author: 'Taylor Vance (Product Design)', description: 'Defined default Ocean and Sunset branding layout grids.', timestamp: '19 May, 11:20', hash: '109ffda' }
];
