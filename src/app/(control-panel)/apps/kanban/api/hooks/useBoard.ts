import { useQuery } from '@tanstack/react-query';
import { kanbanApi } from '../services/kanbanApiService';
import { KanbanBoard } from '../types';

export const boardQueryKey = (boardId: string) => ['kanban', 'board', boardId];

export const useBoard = (boardId: string) => {
	return useQuery<KanbanBoard>({
		queryFn: () => kanbanApi.getBoard(boardId),
		queryKey: boardQueryKey(boardId),
		enabled: !!boardId
	});
};
