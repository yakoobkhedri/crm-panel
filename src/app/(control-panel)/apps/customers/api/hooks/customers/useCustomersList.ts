import { useQuery } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { Customer } from '../../types';

export const CustomersListQueryKey = ['Customers', 'list'];

export const useCustomersList = () => {
	return useQuery<Customer[]>({
		queryFn: customersApi .getCustomersList,
		queryKey: CustomersListQueryKey
	});
};
