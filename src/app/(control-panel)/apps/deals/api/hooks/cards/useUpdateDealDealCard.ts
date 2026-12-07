import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealCardsQueryKey } from './useGetDealDealCards';

export function useUpdateDealDealCard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.updateDealDealCard,
		onSuccess: (_, variables) => {
			if (variables.DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealCardsQueryKey(variables.DealId) });
			}
		}
	});
}
