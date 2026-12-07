import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealLabelsQueryKey } from './useGetDealDealLabels';

export function useDeleteDealDealLabel(DealId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.deleteDealDealLabel,
		onSuccess: () => {
			if (DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealLabelsQueryKey(DealId) });
			}
		}
	});
}
