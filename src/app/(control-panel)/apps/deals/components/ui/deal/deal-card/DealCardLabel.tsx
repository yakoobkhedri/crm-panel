import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import { useGetDealDealLabel } from '../../../../api/hooks/labels/useGetDealDealLabel';

type DealCardLabelProps = {
	id: string;
};

/**
 * The Deal card label component.
 */
function DealCardLabel(props: DealCardLabelProps) {
	const { id } = props;
	const { data: label } = useGetDealDealLabel(id);

	if (!label) {
		return null;
	}

	return (
		<Tooltip
			title={label.title}
			key={id}
		>
			<Chip
				className="text-md mx-1 mb-1.5 font-semibold"
				label={label.title}
				size="small"
			/>
		</Tooltip>
	);
}

export default DealCardLabel;
