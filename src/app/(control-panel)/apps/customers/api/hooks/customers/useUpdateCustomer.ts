import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { CustomersListQueryKey } from './useCustomersList';
import { customerQueryKey } from './useCustomer';

export const useUpdateCustomer = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.updateCustomer,
		onSuccess: (_, Customer) => {
			queryClient.invalidateQueries({ queryKey: CustomersListQueryKey });
			queryClient.invalidateQueries({ queryKey: customerQueryKey(Customer.id) });
		}
	});
};
