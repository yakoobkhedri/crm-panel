import { api } from '@/utils/api';
import { Product } from '../types';

export const productsApi = {
	getProductsList: async (): Promise<Product[]> => {
		return api.get('mock/products/items').json();
	},
	getProduct: async (productId: string): Promise<Product> => {
		return api.get(`mock/products/items/${productId}`).json();
	},
	createProduct: async (product: Omit<Product, 'id'>): Promise<Product> => {
		return api.post('mock/products/items', { json: product }).json();
	},
	updateProduct: async (product: Product): Promise<Product> => {
		return api.put(`mock/products/items/${product.id}`, { json: product }).json();
	},
	deleteProduct: async (productId: string): Promise<void> => {
		await api.delete(`mock/products/items/${productId}`);
	}
};
