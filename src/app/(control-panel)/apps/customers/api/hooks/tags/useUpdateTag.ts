import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { tagsQueryKey, tagQueryKey } from './useTags';

export const useUpdateTag = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.updateTag,
		onSuccess: (_, tag) => {
			queryClient.invalidateQueries({ queryKey: tagsQueryKey });
			queryClient.invalidateQueries({ queryKey: tagQueryKey(tag.id) });
		}
	});
};
