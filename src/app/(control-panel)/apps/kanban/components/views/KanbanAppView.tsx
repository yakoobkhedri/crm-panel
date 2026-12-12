'use client';

import { useParams } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import FuseLoading from '@fuse/core/FuseLoading';
import { useBoardsList } from '../../api/hooks/useBoardsList';
import BoardList from '../ui/BoardList';
import KanbanBoardView from '../ui/KanbanBoardView';

function KanbanAppView() {
	const { data: boards, isLoading } = useBoardsList();
	const { boardId } = useParams<{ boardId: string }>();

	if (isLoading) {
		return <FuseLoading />;
	}

	if (boardId) {
		return <KanbanBoardView boardId={boardId} />;
	}

	return (
		<FusePageSimple
			header={
				<div className="p-6">
					<h1 className="text-3xl font-bold">تخته‌های Kanban</h1>
				</div>
			}
			content={
				<div className="p-6">
					<BoardList boards={boards || []} />
				</div>
			}
		/>
	);
}

export default KanbanAppView;
