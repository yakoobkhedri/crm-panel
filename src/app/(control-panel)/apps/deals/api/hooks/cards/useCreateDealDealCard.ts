import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealCardsQueryKey } from './useGetDealDealCards';
import { getDealDealQueryKey } from '../Deals/useGetDealDeal';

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
