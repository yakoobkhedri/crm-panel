import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from '../Deals/useGetDealDeal';

export function useDeleteDealDealList(DealId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.deleteDealDealList,
		onSuccess: () => {
			// Invalidate the Deal to reflect list deletion
			if (DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(DealId) });
			}
		}
	});
}
