import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealListQueryKey = (listId: string) => ['Deal', 'Deal-list', listId];

export function useGetDealDealList(listId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealList(listId),
		queryKey: getDealDealListQueryKey(listId),
		enabled: !!listId
	});
}
