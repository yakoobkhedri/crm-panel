import { api } from '@/utils/api';
import { Customer, Country, Tag } from '../types';

export const customersApi = {
	getCustomersList: async (): Promise<Customer[]> => {
		return api.get('mock/customers/items').json();
	},

	getCustomer: async (customerId: string): Promise<Customer> => {
		return api.get(`mock/customers/items/${customerId}`).json();
	},

	createCustomer: async (customer: Omit<Customer, 'id'>): Promise<Customer> => {
		return api
			.post('mock/customers/items', {
				json: customer
			})
			.json();
	},

	updateCustomer: async (customer: Customer): Promise<Customer> => {
		return api
			.put(`mock/customers/items/${customer.id}`, {
				json: customer
			})
			.json();
	},

	deleteCustomer: async (customerId: string): Promise<void> => {
		await api.delete(`mock/customers/items/${customerId}`);
	},

	getTags: async (): Promise<Tag[]> => {
		return api.get('mock/customers/tags').json();
	},

	getTag: async (tagId: string): Promise<Tag> => {
		return api.get(`mock/customers/tags/${tagId}`).json();
	},

	createTag: async (tag: Omit<Tag, 'id'>): Promise<Tag> => {
		return api
			.post('mock/customers/tags', {
				json: tag
			})
			.json();
	},

	updateTag: async (tag: Tag): Promise<Tag> => {
		return api
			.put(`mock/customers/tags/${tag.id}`, {
				json: tag
			})
			.json();
	},

	deleteTag: async (tagId: string): Promise<void> => {
		await api.delete(`mock/customers/tags/${tagId}`);
	},

	getCountries: async (): Promise<Country[]> => {
		return api.get('mock/countries').json();
	}
};
