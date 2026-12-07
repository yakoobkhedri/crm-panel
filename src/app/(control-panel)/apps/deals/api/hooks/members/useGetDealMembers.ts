import { useQuery } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { DealMember } from '../../types';

export const DealMembersQueryKey = ['Deal', 'members'] as const;

export function useGetDealMembers() {
	return useQuery<DealMember[]>({
		queryFn: () => DealApiService.getDealMembers(),
		queryKey: DealMembersQueryKey
	});
}
