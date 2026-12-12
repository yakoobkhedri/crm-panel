import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import FuseLoading from '@fuse/core/FuseLoading';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import { useBoard } from '../../api/hooks/useBoard';
import { useReorder } from '../../api/hooks/useReorder';

type KanbanBoardViewProps = {
	boardId: string;
};

function KanbanBoardView({ boardId }: KanbanBoardViewProps) {
	const { data: board, isLoading } = useBoard(boardId);
	const { mutate: reorder } = useReorder();

	if (isLoading) {
		return <FuseLoading />;
	}

	if (!board) {
		return <Typography>تخته پیدا نشد</Typography>;
	}

	const handleDragEnd = (result: DropResult) => {
		const { source, destination } = result;

		if (!destination) return;

		if (source.droppableId === destination.droppableId && source.index === destination.index) {
			return;
		}

		// کپی از lists
		const newLists = board.lists.map((list) => ({
			...list,
			cards: [...list.cards]
		}));

		// پیدا کردن مبدأ و مقصد
		const sourceList = newLists.find((l) => l.id === source.droppableId);
		const destList = newLists.find((l) => l.id === destination.droppableId);

		if (!sourceList || !destList) return;

		// حذف از مبدأ
		const [movedCard] = sourceList.cards.splice(source.index, 1);

		// اضافه به مقصد
		destList.cards.splice(destination.index, 0, movedCard);

		// آپدیت
		reorder({ ...board, lists: newLists });
	};

	return (
		<DragDropContext onDragEnd={handleDragEnd}>
			<div className="flex gap-4 overflow-x-auto p-6">
				{board.lists.map((list) => (
					<Droppable
						key={list.id}
						droppableId={list.id}
					>
						{(provided) => (
							<div
								ref={provided.innerRef}
								{...provided.droppableProps}
								className="min-w-72 rounded-lg bg-gray-100 p-3"
							>
								<div className="mb-3 flex items-center gap-2">
									<Box
										className="h-3 w-3 rounded-full"
										sx={{ bgcolor: list.color }}
									/>
									<Typography className="font-bold">{list.title}</Typography>
									<Typography color="text.secondary">({list.cards.length})</Typography>
								</div>

								{list.cards.map((card, index) => (
									<Draggable
										key={card.id}
										draggableId={card.id}
										index={index}
									>
										{(provided) => (
											<Card
												ref={provided.innerRef}
												{...provided.draggableProps}
												{...provided.dragHandleProps}
												className="mb-2"
											>
												<CardContent>
													<Typography className="font-medium">{card.title}</Typography>
													<Typography
														color="text.secondary"
														className="text-sm"
													>
														{card.description}
													</Typography>
													<div className="mt-2 flex flex-wrap gap-1">
														<Chip
															label={card.priority}
															size="small"
															color={
																card.priority === 'high'
																	? 'error'
																	: card.priority === 'medium'
																		? 'warning'
																		: 'default'
															}
														/>
														{card.assignee && (
															<Chip
																label={card.assignee}
																size="small"
															/>
														)}
													</div>
												</CardContent>
											</Card>
										)}
									</Draggable>
								))}
								{provided.placeholder}
							</div>
						)}
					</Droppable>
				))}
			</div>
		</DragDropContext>
	);
}

export default KanbanBoardView;
