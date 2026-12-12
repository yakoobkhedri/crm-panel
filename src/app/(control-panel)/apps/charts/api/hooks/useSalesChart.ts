import { useQuery } from '@tanstack/react-query';
import { chartsApi } from '../services/chartsApiService';
import { SalesChart } from '../types';

export const salesChartQueryKey = ['charts', 'sales'];

export const useSalesChart = () => {
	return useQuery<SalesChart[]>({
		queryFn: chartsApi.getSalesChart,
		queryKey: salesChartQueryKey
	});
};
