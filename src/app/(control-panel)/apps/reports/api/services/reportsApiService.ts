import { api } from '@/utils/api';
import { Report } from '../types';

export const reportsApi = {
	getReportsList: async (): Promise<Report[]> => {
		return api.get('mock/reports/items').json();
	},
	getReport: async (reportId: string): Promise<Report> => {
		return api.get(`mock/reports/items/${reportId}`).json();
	},
	createReport: async (report: Omit<Report, 'id'>): Promise<Report> => {
		return api.post('mock/reports/items', { json: report }).json();
	},
	updateReport: async (report: Report): Promise<Report> => {
		return api.put(`mock/reports/items/${report.id}`, { json: report }).json();
	},
	deleteReport: async (reportId: string): Promise<void> => {
		await api.delete(`mock/reports/items/${reportId}`);
	}
};
