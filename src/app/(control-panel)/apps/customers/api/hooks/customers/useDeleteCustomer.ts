import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { CustomersListQueryKey } from './useCustomersList';
import { customerQueryKey } from './useCustomer';

export const useDeleteCustomer = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.deleteCustomer,
		onSuccess: (_, CustomerId) => {
			queryClient.invalidateQueries({ queryKey: CustomersListQueryKey });
			queryClient.invalidateQueries({ queryKey: customerQueryKey(CustomerId) });
		}
	});
};
