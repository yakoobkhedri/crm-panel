import { useContext } from 'react';
import { CustomersAppContext } from './CustomersAppContext';

export function useCustomersAppContext() {
	const context = useContext(CustomersAppContext);

	if (!context) {
		throw new Error('useCustomersApp must be used within a CustomersAppProvider');
	}

	return context;
}
