import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealCardsQueryKey = (DealId: string) => ['Deal', 'Deal-cards', DealId];

export function useGetDealDealCards(DealId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealCards(DealId),
		queryKey: getDealDealCardsQueryKey(DealId),
		enabled: !!DealId
	});
}
