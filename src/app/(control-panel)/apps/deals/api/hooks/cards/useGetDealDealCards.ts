import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealDealCardsQueryKey = (DealId: string) => ['Deal', 'Deals', DealId, 'Cards'];

export function useGetDealDealCards(DealId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealDealCards(DealId),
		queryKey: getDealDealCardsQueryKey(DealId),
		enabled: !!DealId
	});
}