import { useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsApi } from '../services/reportsApiService';
import { reportsListQueryKey } from './useReportsList';

export const useDeleteReport = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: reportsApi.deleteReport,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: reportsListQueryKey });
		}
	});
};
