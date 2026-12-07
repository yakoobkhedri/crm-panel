import { useState, ReactNode } from 'react';
import { CustomersAppContext } from './CustomersAppContext';

export function CustomersAppProvider({ children }: { children: ReactNode }) {
	const [searchText, setSearchText] = useState('');

	const resetSearchText = () => {
		setSearchText('');
	};

	const value = {
		searchText,
		setSearchText,
		resetSearchText
	};

	return <CustomersAppContext.Provider value={value}>{children}</CustomersAppContext.Provider>;
}
