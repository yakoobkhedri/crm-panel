import { useQuery } from '@tanstack/react-query';
import { invoicesApi } from '../services/invoicesApiService';
import { Invoice } from '../types';

export const invoicesListQueryKey = ['invoices', 'list'];

export const useInvoicesList = () => {
	return useQuery<Invoice[]>({
		queryFn: invoicesApi.getInvoicesList,
		queryKey: invoicesListQueryKey
	});
};
