import { useQuery } from '@tanstack/react-query';
import { customersApi } from '../../services/customersApiService';
import { Country } from '../../types';

export const countriesQueryKey = ['Customers', 'countries'];

export const useCountries = () => {
	return useQuery<Country[]>({
		queryFn: customersApi.getCountries,
		queryKey: countriesQueryKey
	});
};
