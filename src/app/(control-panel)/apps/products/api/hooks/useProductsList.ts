import { useQuery } from '@tanstack/react-query';
import { productsApi } from '../services/productsApiService';
import { Product } from '../types';

export const productsListQueryKey = ['products', 'list'];

export const useProductsList = () => {
	return useQuery<Product[]>({
		queryFn: productsApi.getProductsList,
		queryKey: productsListQueryKey
	});
};
