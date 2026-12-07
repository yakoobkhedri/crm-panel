import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { DealMembersQueryKey } from './useGetDealMembers';

export function useCreateDealMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: DealApiService.createDealMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: DealMembersQueryKey });
		}
	});
}
