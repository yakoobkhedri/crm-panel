import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { CustomersListQueryKey } from './useCustomersList';

export const useCreateCustomer = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: customersApi.createCustomer,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: CustomersListQueryKey });
		}
	});
};
