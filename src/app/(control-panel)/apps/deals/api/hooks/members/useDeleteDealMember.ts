import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { DealMembersQueryKey } from './useGetDealMembers';

export function useDeleteDealMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.deleteDealMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: DealMembersQueryKey });
		}
	});
}
