import { ReactNode, useState } from 'react';
import { DealCard } from '../../api/types';
import { DealAppContext } from './DealAppContext';

// Initial state
const initialState = {
	cardDialog: {
		open: false,
		data: null
	}
};

export function DealAppContextProvider({ children }: { children: ReactNode }) {
	const [cardDialog, setCardDialog] = useState(initialState.cardDialog);

	const openCardDialog = (card: DealCard) => {
		setCardDialog({ open: true, data: card });
	};

	const closeCardDialog = () => {
		setCardDialog(initialState.cardDialog);
	};

	const value = {
		cardDialog,
		openCardDialog,
		closeCardDialog
	};

	return <DealAppContext.Provider value={value}>{children}</DealAppContext.Provider>;
}
