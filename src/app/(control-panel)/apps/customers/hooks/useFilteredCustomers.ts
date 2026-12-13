import { useMemo } from 'react';
import FuseUtils from '@fuse/utils';
import { useSearch } from './useSearch';
import { Customer } from '../api/types';
import { useCustomersList } from '../api/hooks/customers/useCustomersList';

export function useFilteredCustomers() {
	const { searchText } = useSearch();
	const { data: Customers, isLoading } = useCustomersList();
	const filteredCustomers = useMemo(() => {
		if (!Customers || isLoading) {
			return [];
		}

		if (searchText.length === 0) {
			return Customers;
		}

		if (searchText.length === 0) {
			return Customers;
		}

		return FuseUtils.filterArrayByString<Customer>(Customers, searchText);
	}, [Customers, searchText, isLoading]);

	return { data: filteredCustomers, isLoading };
}
