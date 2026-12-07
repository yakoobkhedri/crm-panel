import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from './useGetDealDeal';

export function useDeleteDealDeal() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.deleteDealDeal,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: getDealDealQueryKey });
		}
	});
}
