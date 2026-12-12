import { useMutation, useQueryClient } from '@tanstack/react-query';
import { kanbanApi } from '../services/kanbanApiService';
import { boardsListQueryKey } from './useBoardsList';
import { boardQueryKey } from './useBoard';

export const useUpdateBoard = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: kanbanApi.updateBoard,
		onSuccess: (board) => {
			queryClient.invalidateQueries({ queryKey: boardsListQueryKey });
			queryClient.invalidateQueries({ queryKey: boardQueryKey(board.id) });
		}
	});
};
