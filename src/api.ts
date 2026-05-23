import { Dataset, ChartConfig, Dashboard, Comment } from './types';

const API_BASE = '/api';

export const api = {
    async getDatasets(): Promise<Dataset[]> {
        const res = await fetch(`${API_BASE}/datasets`);
        return res.json();
    },
    async saveDataset(ds: Dataset): Promise<Dataset> {
        const res = await fetch(`${API_BASE}/datasets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ds),
        });
        return res.json();
    },
    async getCharts(): Promise<ChartConfig[]> {
        const res = await fetch(`${API_BASE}/charts`);
        return res.json();
    },
    async saveChart(chart: ChartConfig): Promise<ChartConfig> {
        const res = await fetch(`${API_BASE}/charts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(chart),
        });
        return res.json();
    },
    async getDashboards(): Promise<Dashboard[]> {
        const res = await fetch(`${API_BASE}/dashboards`);
        return res.json();
    },
    async saveDashboard(dash: Dashboard): Promise<Dashboard> {
        const res = await fetch(`${API_BASE}/dashboards`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dash),
        });
        return res.json();
    },
    async getComments(): Promise<Comment[]> {
        const res = await fetch(`${API_BASE}/comments`);
        return res.json();
    },
    async addComment(comment: Comment): Promise<Comment> {
        const res = await fetch(`${API_BASE}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(comment),
        });
        return res.json();
    },
    async checkHealth(): Promise<{ status: string; hasKey: boolean }> {
        const res = await fetch(`${API_BASE}/health`);
        return res.json();
    }
};
