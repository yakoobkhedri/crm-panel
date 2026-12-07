import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealLabelsQueryKey } from './useGetDealDealLabels';

export function useCreateDealDealLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.createDealDealLabel,
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: getDealDealLabelsQueryKey(variables.DealId) });
		}
	});
}
