import { api } from '@/utils/api';
import { SalesChart } from '../types';

export const chartsApi = {
	getSalesChart: async (): Promise<SalesChart[]> => {
		return api.get('mock/charts/sales').json();
	}
};
