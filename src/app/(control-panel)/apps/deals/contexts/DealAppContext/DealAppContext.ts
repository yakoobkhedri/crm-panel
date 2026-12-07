import { createContext } from 'react';
import { DealCard } from '../../api/types';

// Define the context type
type DealAppContextType = {
	cardDialog: {
		open: boolean;
		data: DealCard | null;
	};
	openCardDialog: (card: DealCard) => void;
	closeCardDialog: () => void;
};

export const DealAppContext = createContext<DealAppContextType | null>(null);
