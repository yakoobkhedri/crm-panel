import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Box from '@mui/material/Box';
import { useCreateDealDeal } from '../../../api/hooks/deals/useCreateDealDeal';

/**
 * The new Deal item component.
 */
function NewDealItem() {
	const { mutate: createNewDeal } = useCreateDealDeal();

	function handleNewDeal() {
		createNewDeal({});
	}

	return (
		<Box
			sx={{
				borderColor: 'divider'
			}}
			className="hover:bg-hover flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 transition-colors duration-150 ease-in-out"
			onClick={handleNewDeal}
			onKeyDown={handleNewDeal}
			role="button"
			tabIndex={0}
		>
			<FuseSvgIcon
				size={48}
				color="disabled"
			>
				lucide:plus
			</FuseSvgIcon>
		</Box>
	);
}

export default NewDealItem;
