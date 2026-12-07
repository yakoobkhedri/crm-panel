import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from './useGetDealDeal';
import { getDealDealQueryKey } from './useGetDealDeal';

export function useUpdateDealDeal() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.updateDealDeal,
		onSuccess: (_, variables) => {
			// Invalidate specific Deal and the Deals list
			if (variables.id) {
				queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(variables.id) });
			}

			queryClient.invalidateQueries({ queryKey: getDealDealQueryKey });
		}
	});
}
