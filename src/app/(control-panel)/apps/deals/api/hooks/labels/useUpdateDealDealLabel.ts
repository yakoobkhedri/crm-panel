import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealLabelQueryKey } from './useGetDealDealLabel';
import { getDealDealLabelsQueryKey } from './useGetDealDealLabels';

export function useUpdateDealDealLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.updateDealDealLabel,
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: getDealDealLabelQueryKey(variables.id) });

			if (variables.DealId) {
				queryClient.invalidateQueries({ queryKey: getDealDealLabelsQueryKey(variables.DealId) });
			}
		}
	});
}
