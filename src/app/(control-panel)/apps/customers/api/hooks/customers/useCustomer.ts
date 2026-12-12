import { useQuery } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { Customer } from '../../types';

export const customerQueryKey = (customerId: string) => ['customers', 'item', customerId];

export const useCustomer = (customerId: string) => {
	return useQuery<Customer>({
		queryFn: () => customersApi.getCustomer(customerId),
		queryKey: customerQueryKey(customerId),
		enabled: !!customerId && customerId !== 'new'
	});
};
