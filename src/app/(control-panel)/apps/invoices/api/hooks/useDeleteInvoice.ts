import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invoicesApi } from '../services/invoicesApiService';
import { invoicesListQueryKey } from './useInvoicesList';

export const useDeleteInvoice = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: invoicesApi.deleteInvoice,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: invoicesListQueryKey });
		}
	});
};
