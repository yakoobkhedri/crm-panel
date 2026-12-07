import { useCustomersAppContext } from '../contexts/CustomersAppContext/useCustomersAppContext';

export function useSearch() {
	const { searchText, setSearchText, resetSearchText } = useCustomersAppContext();

	return {
		searchText,
		setSearchText,
		resetSearchText
	};
}
