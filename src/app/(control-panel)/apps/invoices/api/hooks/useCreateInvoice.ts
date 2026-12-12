import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invoicesApi } from '../services/invoicesApiService';
import { invoicesListQueryKey } from './useInvoicesList';

export const useCreateInvoice = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: invoicesApi.createInvoice,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: invoicesListQueryKey });
		}
	});
};
