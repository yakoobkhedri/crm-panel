import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealListsQueryKey = (DealId: string) => ['Deal', 'Deal-lists', DealId];

export function useGetDealDealLists(DealId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealLists(DealId),
		queryKey: getDealDealListsQueryKey(DealId),
		enabled: !!DealId
	});
}
