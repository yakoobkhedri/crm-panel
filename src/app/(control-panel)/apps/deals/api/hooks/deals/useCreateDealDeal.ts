import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from './useGetDealDeal';

export function useCreateDealDeal() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.createDealDeal,
		onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getDealDealQueryKey() });
		}
	});
}
