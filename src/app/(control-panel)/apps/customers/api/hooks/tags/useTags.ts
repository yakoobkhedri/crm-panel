import { useQuery } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { Tag } from '../../types';

export const tagsQueryKey = ['Customers', 'tags'];
export const tagQueryKey = (tagId: string) => ['Customers', 'tag', tagId];

export const useTags = () => {
	return useQuery<Tag[]>({
		queryFn: customersApi.getTags,
		queryKey: tagsQueryKey
	});
};
