import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealListsQueryKey } from './useGetDealDealLists';
import { getDealDealListQueryKey } from './useGetDealDealList';

export function useUpdateDealDealList() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.updateDealDealList,
		onSuccess: (_, variables) => {
			// Invalidate specific list and the lists for its Deal
			queryClient.invalidateQueries({ queryKey: getDealDealListQueryKey(variables.id) });

			if (variables.DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealListsQueryKey(variables.DealId) });
			}
		}
	});
}
