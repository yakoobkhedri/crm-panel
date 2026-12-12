import { useQuery } from '@tanstack/react-query';
import { kanbanApi } from '../services/kanbanApiService';
import { KanbanBoard } from '../types';

export const boardsListQueryKey = ['kanban', 'boards'];

export const useBoardsList = () => {
	return useQuery<KanbanBoard[]>({
		queryFn: kanbanApi.getBoardsList,
		queryKey: boardsListQueryKey
	});
};
