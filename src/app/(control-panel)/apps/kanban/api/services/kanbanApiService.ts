import { api } from '@/utils/api';
import { KanbanBoard } from '../types';

export const kanbanApi = {
	getBoardsList: async (): Promise<KanbanBoard[]> => {
		return api.get('mock/kanban/boards').json();
	},
	getBoard: async (boardId: string): Promise<KanbanBoard> => {
		return api.get(`mock/kanban/boards/${boardId}`).json();
	},
	updateBoard: async (board: KanbanBoard): Promise<KanbanBoard> => {
		return api.put(`mock/kanban/boards/${board.id}`, { json: board }).json();
	}
};
