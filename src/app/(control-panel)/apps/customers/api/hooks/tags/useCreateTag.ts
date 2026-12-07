import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { tagsQueryKey } from './useTags';

export const useCreateTag = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.createTag,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: tagsQueryKey });
		}
	});
};
