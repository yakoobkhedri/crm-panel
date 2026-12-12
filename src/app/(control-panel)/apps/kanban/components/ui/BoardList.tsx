import Link from '@fuse/core/Link';
import Typography from '@mui/material/Typography';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { KanbanBoard } from '../../api/types';

type BoardListProps = {
	boards: KanbanBoard[];
};

function BoardList({ boards }: BoardListProps) {
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			{boards.map((board) => (
				<Link
					key={board.id}
					to={`/apps/kanban/${board.id}`}
					className="rounded-lg border p-4 shadow-sm transition-shadow hover:shadow-md"
				>
					<div className="flex items-center gap-2">
						<FuseSvgIcon>lucide:columns-3</FuseSvgIcon>
						<Typography className="font-bold">{board.title}</Typography>
					</div>
					<Typography
						color="text.secondary"
						className="mt-2 text-sm"
					>
						{board.lists.length} ستون، {board.lists.reduce((acc, l) => acc + l.cards.length, 0)} کارت
					</Typography>
				</Link>
			))}
		</div>
	);
}

export default BoardList;
