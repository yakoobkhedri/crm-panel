import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealListsQueryKey } from './useGetDealDealLists';
import { getDealDealQueryKey } from '../deals/useGetDealDeal';

export function useCreateDealDealList() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.createDealDealList,
		onSuccess: (_, variables) => {
			// Invalidate Deal lists and the specific Deal
			if (variables.DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealListsQueryKey(variables.DealId) });
				queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(variables.DealId) });
			}
		}
	});
}
