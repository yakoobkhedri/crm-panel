import { createContext } from 'react';

export type CustomersAppState = {
	searchText: string;
	setSearchText: (text: string) => void;
	resetSearchText: () => void;
};

export const CustomersAppContext = createContext<CustomersAppState | null>(null);
