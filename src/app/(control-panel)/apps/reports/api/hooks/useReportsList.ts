import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../services/reportsApiService';
import { Report } from '../types';

export const reportsListQueryKey = ['reports', 'list'];

export const useReportsList = () => {
	return useQuery<Report[]>({
		queryFn: reportsApi.getReportsList,
		queryKey: reportsListQueryKey
	});
};
