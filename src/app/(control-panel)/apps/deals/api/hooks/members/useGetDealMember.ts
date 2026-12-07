import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';

export const getDealMemberQueryKey = (memberId: string) => ['Deal', 'member', memberId];

export function useGetDealMember(memberId: string) {
	return useQuery({
		queryFn: () => DealApiService.getDealMember(memberId),
		queryKey: getDealMemberQueryKey(memberId),
		enabled: !!memberId
	});
}
