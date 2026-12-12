import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { Deal } from '../../types';

export const getDealDealQueryKey = (dealId?: string) => (dealId ? ['Deal', 'Deals', dealId] : ['Deal', 'Deals']);

export const useGetDealDeal = (dealId?: string) => {
	return useQuery<Deal[]>({
		queryFn: () => DealApiService.getDealDeals(),
		queryKey: getDealDealQueryKey(dealId),
		enabled: !dealId
	});
};
