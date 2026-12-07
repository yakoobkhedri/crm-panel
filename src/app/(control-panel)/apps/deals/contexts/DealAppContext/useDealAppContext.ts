import { useContext } from 'react';
import { DealAppContext } from './DealAppContext';

export function useDealAppContext() {
	const context = useContext(DealAppContext);

	if (!context) {
		throw new Error('useDealApp must be used within a DealAppProvider');
	}

	return context;
}
