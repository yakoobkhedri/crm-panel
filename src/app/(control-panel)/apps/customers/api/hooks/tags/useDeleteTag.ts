import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { tagsQueryKey, tagQueryKey } from './useTags';
export const useDeleteTag = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.deleteTag,
		onSuccess: (_, tagId) => {
			queryClient.invalidateQueries({ queryKey: tagsQueryKey });
			queryClient.invalidateQueries({ queryKey: tagQueryKey(tagId) });
		}
	});
};
