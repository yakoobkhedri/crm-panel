'use client';

import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
import FusePageSimple from '@fuse/core/FusePageSimple';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import { styled } from '@mui/material/styles';
import DealAddList from '../ui/deal/deal-list/DealAddList';
import DealList from '../ui/deal/deal-list/DealList';
import DealCardDialog from '../ui/deal/card/DealCardDialog';
import DealHeader from '../ui/deal/BoardHeader';
import useParams from '@fuse/hooks/useParams';
import { useDealReorder } from '../../api/hooks/order/useDealReorder';
import { useSnackbar } from 'notistack';

const Root = styled(FusePageSimple)(() => ({
	'& .container': {
		maxWidth: '100%!important'
	},
	'& .FusePageSimple-header': {}
}));

/**
 * The Deal component.
 */
function DealView() {
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const routeParams = useParams<{ DealId: string }>();
	const { DealId } = routeParams;
	const { enqueueSnackbar } = useSnackbar();

	const { reorderList, reorderCard, Deal } = useDealReorder(DealId);

	function onDragEnd(result: DropResult) {
		const { source, destination } = result;

		// dropped nowhere
		if (!destination) {
			return;
		}

		// did not move anywhere - can bail early
		if (source.droppableId === destination.droppableId && source.index === destination.index) {
			return;
		}

		// reordering list
		if (result.type === 'list') {
			reorderList(result);
			enqueueSnackbar('List Order Saved', {
				variant: 'success'
			});
		}

		// reordering card
		if (result.type === 'card') {
			reorderCard(result);
			enqueueSnackbar('Card Order Saved', {
				variant: 'success'
			});
		}
	}

	if (!Deal) {
		return null;
	}

	return (
		<>
			<Root
				header={<DealHeader />}
				content={
					Deal?.lists ? (
						<div className="flex h-full flex-1 overflow-x-auto overflow-y-hidden">
							<DragDropContext onDragEnd={onDragEnd}>
								<Droppable
									droppableId="list"
									type="list"
									direction="horizontal"
								>
									{(provided) => (
										<div
											ref={provided.innerRef}
											className="flex px-2 py-4 md:px-3 md:py-6"
										>
											{Deal?.lists.map((list, index) => (
												<DealList
													DealId={Deal.id}
													key={list.id}
													listId={list.id}
													cardIds={list.cards}
													index={index}
												/>
											))}

											{provided.placeholder}

											<DealAddList />
										</div>
									)}
								</Droppable>
							</DragDropContext>
						</div>
					) : null
				}
				scroll={isMobile ? 'page' : 'content'}
			/>
			<DealCardDialog />
		</>
	);
}

export default DealView;
