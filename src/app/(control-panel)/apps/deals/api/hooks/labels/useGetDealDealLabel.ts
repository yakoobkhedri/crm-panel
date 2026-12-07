import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealLabelQueryKey = (labelId: string) => ['Deal', 'Deal-label', labelId];

export function useGetDealDealLabel(labelId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealLabel(labelId),
		queryKey: getDealDealLabelQueryKey(labelId),
		enabled: !!labelId
	});
}
