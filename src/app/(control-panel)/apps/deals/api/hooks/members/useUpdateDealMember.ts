import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { DealMembersQueryKey } from './useGetDealMembers';
import { getDealMemberQueryKey } from './useGetDealMember';

export function useUpdateDealMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.updateDealMember,
		onSuccess: (_, variables) => {
			// Invalidate specific member and the members list
			if (variables.id) {
				queryClient.invalidateQueries({ queryKey: getDealMemberQueryKey(variables.id) });
			}

			queryClient.invalidateQueries({ queryKey: DealMembersQueryKey });
		}
	});
}
