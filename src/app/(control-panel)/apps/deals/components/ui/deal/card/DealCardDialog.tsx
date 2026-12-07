import Dialog from '@mui/material/Dialog';
import DealCardForm from './DealCardForm';
import { useDealAppContext } from '../../../../contexts/DealAppContext/useDealAppContext';

/**
 * The Deal card dialog component.
 */
function DealCardDialog() {
	const { cardDialog, closeCardDialog } = useDealAppContext();

	return (
		<Dialog
			classes={{
				paper: 'max-w-2xl w-full m-2 sm:m-6'
			}}
			onClose={closeCardDialog}
			open={cardDialog.open}
		>
			<DealCardForm />
		</Dialog>
	);
}

export default DealCardDialog;
