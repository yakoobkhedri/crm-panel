export type Report = {
	id: string;
	title: string;
	description?: string;
	type: 'sales' | 'customers' | 'deals' | 'tasks';
	value: number;
	date: string;
	createdBy: string;
};

export type ReportType = 'sales' | 'customers' | 'deals' | 'tasks';
