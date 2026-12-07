import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealLabelsQueryKey = (DealId: string) => ['Deal', 'Deal-labels', DealId];

export function useGetDealDealLabels(DealId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealLabels(DealId),
		queryKey: getDealDealLabelsQueryKey(DealId),
		enabled: !!DealId
	});
}
