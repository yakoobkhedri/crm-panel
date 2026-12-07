import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealCardsQueryKey } from './useGetDealDealCards';

export function useDeleteDealDealCard(DealId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.deleteDealDealCard,
		onSuccess: () => {
			if (DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealCardsQueryKey(DealId) });
			}
		}
	});
}
