import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../services/productsApiService';
import { productsListQueryKey } from './useProductsList';

export const useCreateProduct = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: productsApi.createProduct,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: productsListQueryKey });
		}
	});
};
