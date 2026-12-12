import { useMutation, useQueryClient } from '@tanstack/react-query';
import { kanbanApi } from '../services/kanbanApiService';
import { boardsListQueryKey } from './useBoardsList';
import { boardQueryKey } from './useBoard';

export const useReorder = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: kanbanApi.updateBoard,
		onSuccess: (board) => {
			queryClient.setQueryData(boardQueryKey(board.id), board);
			queryClient.invalidateQueries({ queryKey: boardsListQueryKey });
		}
	});
};
