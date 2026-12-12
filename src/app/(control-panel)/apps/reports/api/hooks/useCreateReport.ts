import { useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsApi } from '../services/reportsApiService';
import { reportsListQueryKey } from './useReportsList';

export const useCreateReport = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: reportsApi.createReport,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: reportsListQueryKey });
		}
	});
};
