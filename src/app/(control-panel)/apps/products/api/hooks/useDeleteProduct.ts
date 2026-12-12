import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../services/productsApiService';
import { productsListQueryKey } from './useProductsList';

export const useDeleteProduct = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: productsApi.deleteProduct,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: productsListQueryKey });
		}
	});
};
