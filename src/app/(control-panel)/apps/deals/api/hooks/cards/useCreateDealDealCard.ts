import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from '../deals/useGetDealDeal';
export const getDealDealCardsQueryKey = (DealId: string) => ['Deal', 'Deals', DealId, 'Cards'];

export function useCreateDealDealCard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.createDealDealCard,
		onSuccess: (_, variables) => {
			// Invalidate cards list and the Deal to reflect new card
			queryClient.invalidateQueries({ queryKey: getDealDealCardsQueryKey(variables.DealId) });
			queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(variables.DealId) });
		}
	});
}
